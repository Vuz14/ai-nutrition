"""
Migration script to fix is_edited NULL values in advice_history table.
Run this once to fix all existing records.
"""
import sys
import os

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from database import SessionLocal, engine
from sqlalchemy import text

def fix_is_edited_null():
    """Fix NULL values in is_edited column"""
    db = SessionLocal()
    try:
        print("[Migration] Fixing is_edited NULL values...")
        
        # Update NULL values to False (0)
        result = db.execute(
            text("UPDATE advice_history SET is_edited = 0 WHERE is_edited IS NULL")
        )
        db.commit()
        
        print(f"[Migration] Updated {result.rowcount} records")
        
        # Verify
        null_count = db.execute(
            text("SELECT COUNT(*) FROM advice_history WHERE is_edited IS NULL")
        ).scalar()
        
        if null_count == 0:
            print("[Migration] SUCCESS: All NULL values fixed!")
        else:
            print(f"[Migration] WARNING: Still {null_count} NULL values remaining")
            
    except Exception as e:
        print(f"[Migration] ERROR: {str(e)}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    fix_is_edited_null()
