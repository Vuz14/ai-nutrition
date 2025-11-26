"""
Database connection module for SQL Server
Handles connection pooling and query execution
"""

import pyodbc
from typing import Optional, List, Dict, Any
from contextlib import contextmanager
import logging

logger = logging.getLogger(__name__)


class DatabaseConnection:
    """
    Manages SQL Server database connections with context manager support
    """

    def __init__(
        self,
        server: str,
        database: str,
        username: str,
        password: str,
        driver: str = "{ODBC Driver 17 for SQL Server}",
    ):
        """
        Initialize database connection parameters

        Args:
            server: SQL Server hostname
            database: Database name
            username: Database username
            password: Database password
            driver: ODBC driver name
        """
        self.connection_string = (
            f"Driver={driver};"
            f"Server={server};"
            f"Database={database};"
            f"UID={username};"
            f"PWD={password};"
        )
        self.connection: Optional[pyodbc.Connection] = None

    @contextmanager
    def get_connection(self):
        """
        Context manager for database connections
        """
        try:
            self.connection = pyodbc.connect(self.connection_string)
            yield self.connection
        except pyodbc.Error as e:
            logger.error(f"Database connection error: {e}")
            raise
        finally:
            if self.connection:
                self.connection.close()

    def execute_query(self, query: str, params: tuple = ()) -> List[Dict[str, Any]]:
        """
        Execute SELECT query and return results

        Args:
            query: SQL query string
            params: Query parameters for parameterized queries

        Returns:
            List of dictionaries representing rows
        """
        try:
            with self.get_connection() as conn:
                cursor = conn.cursor()
                cursor.execute(query, params)
                columns = [description[0] for description in cursor.description]
                return [dict(zip(columns, row)) for row in cursor.fetchall()]
        except pyodbc.Error as e:
            logger.error(f"Query execution error: {e}")
            return []

    def execute_update(self, query: str, params: tuple = ()) -> int:
        """
        Execute INSERT/UPDATE/DELETE query

        Args:
            query: SQL query string
            params: Query parameters

        Returns:
            Number of affected rows
        """
        try:
            with self.get_connection() as conn:
                cursor = conn.cursor()
                cursor.execute(query, params)
                conn.commit()
                return cursor.rowcount
        except pyodbc.Error as e:
            logger.error(f"Update execution error: {e}")
            return 0

    def execute_procedure(
        self, proc_name: str, params: tuple = ()
    ) -> List[Dict[str, Any]]:
        """
        Execute stored procedure

        Args:
            proc_name: Procedure name
            params: Procedure parameters

        Returns:
            Procedure results
        """
        try:
            with self.get_connection() as conn:
                cursor = conn.cursor()
                cursor.execute(f"EXEC {proc_name} {','.join(['?' for _ in params])}", params)
                if cursor.description:
                    columns = [description[0] for description in cursor.description]
                    return [dict(zip(columns, row)) for row in cursor.fetchall()]
                return []
        except pyodbc.Error as e:
            logger.error(f"Procedure execution error: {e}")
            return []
