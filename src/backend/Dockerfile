# Stage 1: Builder
FROM python:3.10-slim AS builder

# System setup
ENV PYTHONPATH=/app
ENV PYTHONUNBUFFERED=1
ENV UV_COMPILE_BYTECODE=1
ENV UV_LINK_MODE=copy
WORKDIR /app/

# Use Astral's UV package manager
COPY --from=ghcr.io/astral-sh/uv:0.5.11 /uv /uvx /bin/

# Cache dependencies first (copy only pyproject.toml)
COPY pyproject.toml /app/
RUN --mount=type=cache,target=/root/.cache/uv \
    uv venv .venv && \
    uv sync --no-install-project

# Copy full app source
COPY . /app/

# Install the project using uv sync (handles everything properly)
RUN --mount=type=cache,target=/root/.cache/uv \
    uv sync

# Stage 2: Minimal runtime
FROM python:3.10-slim AS runtime

ENV PYTHONUNBUFFERED=1
ENV PATH="/app/.venv/bin:$PATH"
WORKDIR /app/

# Copy only virtualenv and app code
COPY --from=builder /app/.venv /app/.venv
COPY . /app/


# Reduce image size: cleanup unused packages
RUN apt-get update && apt-get install -y libstdc++6 && apt-get clean && rm -rf /var/lib/apt/lists/*

# Expose FastAPI port
EXPOSE 8000

# Gunicorn: Optimized for 4-core VPS (~500 users) — tweakable
CMD ["gunicorn", "-k", "uvicorn.workers.UvicornWorker", "swx_api.core.main:app", "-b", "0.0.0.0:8000", "--workers", "2", "--threads", "4", "--log-level", "info", "--timeout", "60", "--keep-alive", "5"]
