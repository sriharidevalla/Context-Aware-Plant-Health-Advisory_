# Context-Aware Plant Health Advisory Using EfficientNet and ViT

A hybrid deep learning framework for intelligent plant disease detection using EfficientNet and Vision Transformer (ViT) architectures.

## Overview

Crop diseases significantly impact agricultural productivity. Many existing deep learning systems rely on single convolutional models and controlled datasets, which limits their ability to generalize effectively under practical farming conditions.

This project presents a context-aware plant health advisory system that integrates EfficientNet and Vision Transformer (ViT) to capture both fine-grained lesion features and global spatial patterns from leaf images. The framework combines disease prediction with advisory support to provide structured and actionable outputs.

## Key Contributions

- Hybrid EfficientNet–ViT architecture for improved disease classification
- Integrated disease severity estimation
- Context-aware advisory workflow
- Multi-dataset evaluation for improved generalization

## Interface

![Interface](public/images/interface.png)

## Input Module

![Input Module](public/images/input.png)

## System Architecture

The system follows a modular pipeline:

### Input Module
- Leaf image upload
- Optional user query input

### Image Preprocessing Module
- Image resizing
- Normalization
- Noise reduction
- Image validation

### Vision Analysis Module
- EfficientNet for local feature extraction
- Vision Transformer (ViT) for global contextual modeling
- Feature fusion and classification

### Advisory Module
- Disease prediction
- Severity estimation
- Treatment and prevention guidance

### Context Fusion Module (Optional)
- Soil and climate data integration
- Temporal disease monitoring

## Datasets

The system is evaluated using:

- **PlantVillage** (controlled benchmark dataset)
- **PlantDoc** (diverse field-like dataset)

## Conclusion

The hybrid EfficientNet–ViT framework enhances classification robustness and supports a context-aware advisory workflow. By combining local lesion representation with global contextual modeling, the system provides reliable and structured plant disease diagnosis suitable for practical agricultural environments.

This repository contains the implementation of the proposed context-aware plant health advisory framework.

## License

This project is developed for academic and research purposes.

---

**Department of Allied Computer Science and Engineering**  
**Vignan's Lara Institute of Technology and Science, Andhra Pradesh, India**
