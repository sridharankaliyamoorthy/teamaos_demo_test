## EduScale Engine Architecture

```mermaid
graph TD
    subgraph Frontend (React + Chakra UI)
        A[Overview Page] -->|ingest| B[/api/ingestion/ingest]
        A -->|list summary| C[/api/ingestion/datasets]
        D[Analytics Page] -->|summary| E[/api/analytics/summary]
        D -->|trends| F[/api/analytics/trends]
        D -->|themes| G[/api/analytics/themes]
        H[Compare Page] -->|search| I[/api/schools/search]
        H -->|compare| J[/api/schools/compare]
    end

    subgraph FastAPI Backend
        B --> K[Ingestion Service\nPII masking + normalization]
        C --> K
        K --> L[Analytics Service\nnumeric metrics cache]
        K --> M[NLP Service\ntheme extraction]
        L --> E
        L --> F
        M --> G
        K --> N[School Service\nlookup + comparison]
        N --> I
        N --> J
        O[Config Route] --> P[Frontend metadata]
    end

    subgraph Storage (data/)
        Q[raw/]:::folder
        R[normalized/]:::folder
        S[summaries/]:::folder
        T[analytics/metrics/]:::folder
        U[analytics/themes/]:::folder
    end

    K --> Q
    K --> R
    K --> S
    L --> T
    M --> U

    classDef folder fill:#f3f4f6,stroke:#cbd5f5,color:#1a202c;
```

**Key takeaways**

- File uploads are streamed to `data/raw/`, de-identified, then normalized for downstream analytics.
- Numeric metrics and qualitative themes are cached so dashboards load instantly.
- All user-facing pages consume the same REST API (also exposed to partner systems).

