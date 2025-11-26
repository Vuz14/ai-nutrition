"""
Image and text preprocessing utilities
"""

from PIL import Image
import base64
from io import BytesIO
from typing import Tuple, Optional
import logging

logger = logging.getLogger(__name__)


def resize_image(image_file, max_size: Tuple[int, int] = (400, 400)) -> Image.Image:
    """
    Resize image to max dimensions while maintaining aspect ratio

    Args:
        image_file: Uploaded image file
        max_size: Maximum dimensions (width, height)

    Returns:
        Resized PIL Image
    """
    try:
        img = Image.open(image_file)
        img.thumbnail(max_size, Image.Resampling.LANCZOS)
        return img
    except Exception as e:
        logger.error(f"Image resize error: {e}")
        raise


def image_to_base64(image: Image.Image, format: str = "JPEG") -> str:
    """
    Convert PIL Image to base64 string

    Args:
        image: PIL Image object
        format: Image format

    Returns:
        Base64 encoded string
    """
    try:
        img_byte_arr = BytesIO()
        image.save(img_byte_arr, format=format)
        img_byte_arr.seek(0)
        return base64.b64encode(img_byte_arr.getvalue()).decode()
    except Exception as e:
        logger.error(f"Image encoding error: {e}")
        raise


def validate_image(image_file) -> bool:
    """
    Validate if file is valid image

    Args:
        image_file: Uploaded file

    Returns:
        True if valid image
    """
    try:
        img = Image.open(image_file)
        img.verify()
        return True
    except Exception as e:
        logger.error(f"Image validation error: {e}")
        return False


def clean_text(text: str) -> str:
    """
    Clean and normalize text

    Args:
        text: Raw text

    Returns:
        Cleaned text
    """
    text = text.strip()
    text = " ".join(text.split())
    return text
