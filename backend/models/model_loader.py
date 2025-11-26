"""
Load and manage AI models (vision, LLM)
"""

import logging
from typing import Optional, Any
import google.generativeai as genai

logger = logging.getLogger(__name__)


class ModelManager:
    """
    Manages loading and caching of AI models
    """

    _instance = None
    _models: dict = {}

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(ModelManager, cls).__new__(cls)
        return cls._instance

    @classmethod
    def load_vision_model(cls) -> Optional[Any]:
        """
        Load Gemini Vision model

        Returns:
            Gemini model instance
        """
        try:
            if "vision" not in cls._models:
                cls._models["vision"] = genai.GenerativeModel("gemini-2.5-pro")
                logger.info("Vision model loaded successfully")
            return cls._models["vision"]
        except Exception as e:
            logger.error(f"Failed to load vision model: {e}")
            return None

    @classmethod
    def load_llm_model(cls) -> Optional[Any]:
        """
        Load Gemini LLM model

        Returns:
            Gemini model instance
        """
        try:
            if "llm" not in cls._models:
                cls._models["llm"] = genai.GenerativeModel("gemini-2.5-pro")
                logger.info("LLM model loaded successfully")
            return cls._models["llm"]
        except Exception as e:
            logger.error(f"Failed to load LLM model: {e}")
            return None

    @classmethod
    def get_model(cls, model_type: str) -> Optional[Any]:
        """
        Get cached model

        Args:
            model_type: Type of model (vision, llm)

        Returns:
            Model instance or None
        """
        if model_type == "vision":
            return cls.load_vision_model()
        elif model_type == "llm":
            return cls.load_llm_model()
        return None
