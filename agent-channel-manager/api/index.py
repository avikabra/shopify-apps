"""Vercel Python entrypoint: exposes the FastAPI ASGI app.

Vercel's Python runtime looks for an `app` variable in files under api/.
The application package lives in ../app (project root), so make the root
importable first. Deploy notes: see ../../deploy/VERCEL.md.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.main import app  # noqa: E402,F401
