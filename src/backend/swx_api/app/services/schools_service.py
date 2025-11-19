from __future__ import annotations

from pathlib import Path
from typing import Dict, List, Optional, Sequence

import pandas as pd

from swx_api.app.services import ingestion_service, sample_data


NAME_CANDIDATE_COLUMNS = ["name", "school_name", "institution", "title"]
REGION_COLUMNS = ["region", "district", "praha_district", "kraj"]


def _load_school_frames() -> List[pd.DataFrame]:
    frames: List[pd.DataFrame] = []
    for dataset in ingestion_service.list_datasets():
        path = Path(dataset["normalized_path"])
        if path.suffix.lower() != ".csv":
            continue
        try:
            df = pd.read_csv(path)
        except Exception:
            continue

        name_column = _detect_name_column(df)
        if not name_column:
            continue

        df = df.copy()
        df["_dataset"] = dataset["name"]
        df["_name_column"] = name_column
        frames.append(df)
    return frames


def _detect_name_column(df: pd.DataFrame) -> Optional[str]:
    for column in df.columns:
        if column.lower() in NAME_CANDIDATE_COLUMNS:
            return column
    return None


def search_schools(query: str, limit: int = 20) -> List[Dict[str, object]]:
    query_lower = query.lower()
    results: List[Dict[str, object]] = []

    for frame in _load_school_frames():
        name_column = frame["_name_column"].iloc[0]
        region_column = next((col for col in REGION_COLUMNS if col in frame.columns), None)

        mask = frame[name_column].astype(str).str.lower().str.contains(query_lower)
        if region_column:
            mask |= frame[region_column].astype(str).str.lower().str.contains(query_lower)

        matches = frame[mask].head(limit - len(results))
        for _, row in matches.iterrows():
            results.append(
                {
                    "dataset": row["_dataset"],
                    "name": row[name_column],
                    "region": row.get(region_column),
                    "attributes": _extract_row_attributes(row, exclude=[name_column, region_column]),
                }
            )
            if len(results) >= limit:
                return results

    if results:
        return results

    # Fallback to sample data for demo readiness
    return sample_data.search_sample_schools(query)[:limit]


def compare_schools(names: Sequence[str]) -> Dict[str, Dict[str, float]]:
    name_set = {name.strip().lower() for name in names if name.strip()}
    comparisons: Dict[str, Dict[str, float]] = {}

    for frame in _load_school_frames():
        name_column = frame["_name_column"].iloc[0]
        numeric_columns = frame.select_dtypes(include=["number"]).columns
        if numeric_columns.empty:
            continue

        for _, row in frame.iterrows():
            normalized_name = str(row[name_column]).strip().lower()
            if normalized_name not in name_set:
                continue
            comparisons[str(row[name_column])] = {
                column: float(row[column]) for column in numeric_columns
            }

    if comparisons:
        return comparisons

    return sample_data.compare_sample_schools(list(names))


def _extract_row_attributes(row: pd.Series, exclude: List[Optional[str]]) -> Dict[str, object]:
    excluded = {col for col in exclude if col}
    excluded.update({"_dataset", "_name_column"})
    return {
        column: row[column]
        for column in row.index
        if column not in excluded and not pd.isna(row[column])
    }

