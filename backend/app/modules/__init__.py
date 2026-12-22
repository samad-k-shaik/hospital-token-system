"""Business modules. Read docs/architecture.md before adding code.

Rules:
1. A module's tables are queried only by its own repository.py.
2. Other modules call only its service.py functions, listed in its __init__.py.
3. Dependencies point one way: booking -> doctors -> hospitals -> core.
"""
