---
layout: archive
title: "Portfolio"
permalink: /portfolio/
author_profile: true
---
<link rel="stylesheet" href="https://www.w3schools.com/w3css/4/w3.css"> <style> img {margin-bottom: 0.5%} p.tech{margin-top: -1.5%; margin-bottom: -1.5%}</style>

# GitHub Accounts

[![umermjd11](https://img.shields.io/badge/umermjd11-Personal%20%26%20Development-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/umermjd11)  
[![umermajeedkhu](https://img.shields.io/badge/umermajeedkhu-Research-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/umermajeedkhu)  
[![umeradl](https://img.shields.io/badge/umeradl-Development-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/umeradl)


# InfiniteZero Network — DevNet

[![DevNet](https://img.shields.io/badge/GitHub-InfiniteZeroFoundation%2FDevNet-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/InfiniteZeroFoundation/DevNet) <br>
![Ethereum](https://img.shields.io/badge/Ethereum-3C3C3D?style=for-the-badge&logo=ethereum&logoColor=white) ![Solidity](https://img.shields.io/badge/Solidity-363636?style=for-the-badge&logo=solidity&logoColor=white) ![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

- Open protocol for training shared AI models on data where it lives using federated learning—participants train locally and share **model updates, not raw data**.
- Ethereum smart contracts (`foundry/`) coordinate training rounds, scoring, staking, slashing, and rewards; `dincli` provides the CLI for validators, clients, and model owners, alongside reference model services (`cache_model_0/`).
- **Components & Ecosystem:**
  - **Docker** (`dincli/docker/`): Containerized `node` and `worker` runtime environments for running network participants and sandboxed tasks.
  - **Daemon** (`dind` / `modelownerd`): Event-driven background daemon for automating round participation, model-owner workflows, and health monitoring.
  - **SDK** (`dincli/sdk/`): Shared Python SDK layer extracting Web3, IPFS, wallet, and manifest operations for reuse across `dincli` and `dind` (in active integration).
  - **Indexer** (The Graph subgraph): Off-chain indexing layer for scalable querying and pagination of model registrations, stake/slash events, tasks, and protocol history (in active integration).
- DevNet 1.0 is live and experimental on Optimism Sepolia (`main`), with DevNet 2.0 in active development (`develop`).


# din-agent — MCP Server for DIN DevNet

[![din-agent](https://img.shields.io/badge/GitHub-umermjd11%2Fdin--agent-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/umermjd11/din-agent) [![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](https://github.com/umermjd11/din-agent/blob/master/LICENSE) <br>
![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![MCP](https://img.shields.io/badge/MCP-Model%20Context%20Protocol-111827?style=for-the-badge) ![GraphQL](https://img.shields.io/badge/GraphQL-E10098?style=for-the-badge&logo=graphql&logoColor=white) ![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white) ![Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?style=for-the-badge&logo=kubernetes&logoColor=white)

- Open-source (MIT) read-only **Model Context Protocol (MCP) server** giving AI assistants (Claude Code, Desktop, VS Code, Cursor) natural-language access to live DIN DevNet state without handling wallets or private keys.
- **Safety & reliability:** Subgraph-first queries with wall-clock, chain-head RPC freshness, and deployment-address mismatch guards (preventing stale-indexer hallucinations), falling back to `dincli` via an allow-listed subprocess runner with no shell access (including commit/reveal `k/n` counts via DevNet PR #422).
- **Tools:**
  - On `master`: `gi_state`, `gi_participants`, `list_models`, `din_contracts`, `dincli_version`.
  - On [`feat/my-status-tier3`](https://github.com/umermjd11/din-agent/tree/feat/my-status-tier3) *(not yet merged to `master`)*: `my_status` (wallet roles/submissions; assigned batches pending DevNet #453).
- **Engineering & deployment scaffolding** on [`feat/tier4-remote-mcp`](https://github.com/umermjd11/din-agent/tree/feat/tier4-remote-mcp) *(built on `feat/my-status-tier3`, not yet merged to `master`)*: Authenticated stateless **Streamable HTTP** (`/mcp`), non-root Python 3.12 **Docker** image, **Kubernetes** manifests (read-only rootfs, dropped capabilities, TLS Ingress), and SHA-pinned **GitHub Actions CI** (`uv`, Ruff, **52 passing tests**, container build) with a manual GHCR/`kubectl` deploy workflow (scaffolding; not yet cloud-provisioned).


# DIN Protocol — v1 Full-Stack Prototype (`DINv1MVC`)

[![DINv1MVC](https://img.shields.io/badge/GitHub-umermjd11%2FDINv1MVC-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/umermjd11/DINv1MVC) [![White Paper](https://img.shields.io/badge/White%20Paper-InfiniteZeroFoundation-0A66C2?style=for-the-badge&logo=github&logoColor=white)](https://github.com/InfiniteZeroFoundation/White-Paper) <br>
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black) ![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white) ![Hardhat](https://img.shields.io/badge/Hardhat-FF9E0F?style=for-the-badge&logo=hardhat&logoColor=black) ![Solidity](https://img.shields.io/badge/Solidity-363636?style=for-the-badge&logo=solidity&logoColor=white)

- Full-stack prototype implementing the **DIN Decentralized Auditing Protocol** and **DIN Decentralized Aggregation Protocol** for reward-incentivized federated learning.
- Combines a **React** frontend, **FastAPI** API middleware, and **Hardhat (EVM)** smart-contract backend into an end-to-end decentralized coordination and auditing workflow.


# AIchainVerse & Writing

[![Website — aichainverse.github.io](https://img.shields.io/badge/Website-aichainverse.github.io-0A0A0A?style=for-the-badge&logo=googlechrome&logoColor=white)](https://aichainverse.github.io/)&nbsp;&nbsp;[![YouTube — AIchainVerse](https://img.shields.io/badge/YouTube-AIchainVerse-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@AIchainVerse)&nbsp;&nbsp;[![Instagram — @aichainverse](https://img.shields.io/badge/Instagram-@aichainverse-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/aichainverse/)&nbsp;&nbsp;[![LinkedIn — AIChainVerse](https://img.shields.io/badge/LinkedIn-AIChainVerse-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/company/145533038/)&nbsp;&nbsp;[![Facebook — AIchainVerse](https://img.shields.io/badge/Facebook-AIchainVerse-1877F2?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/aichainverse)&nbsp;&nbsp;[![TikTok — @aichainverse](https://img.shields.io/badge/TikTok-@aichainverse-000000?style=for-the-badge&logo=tiktok&logoColor=white)](https://www.tiktok.com/@aichainverse)&nbsp;&nbsp;[![Medium — @umermjd11](https://img.shields.io/badge/Medium-@umermjd11-12100E?style=for-the-badge&logo=medium&logoColor=white)](https://medium.com/@umermjd11)


# Data Science

## My Datasets


1. Pakistan-PHD country directory (PCD)  
   [![Kaggle Dataset](https://img.shields.io/badge/Kaggle--Dataset-%2344BAE8.svg?&style=for-the-badge&logo=kaggle&logoColor=black)](https://www.kaggle.com/umermjd11/pakistanphd-country-directory-pcd)

   A list of all the PhDs Pakistani universities have produced.

2. Ph.Ds. produced by Pakistanis universities 2010-14  
[![Kaggle Dataset](https://img.shields.io/badge/Kaggle--Dataset-%2344BAE8.svg?&style=for-the-badge&logo=kaggle&logoColor=black)](https://www.kaggle.com/umermjd11/phds-produced-by-pakistanis-universities-201014)

   Ph.Ds. produced by Pakistan's public and private sector universities from 2010 to 2014.

3. Districts_of_Pakistan  
    [![Kaggle Dataset](https://img.shields.io/badge/Kaggle--Dataset-%2344BAE8.svg?&style=for-the-badge&logo=kaggle&logoColor=black)](https://www.kaggle.com/umermjd11/districts-of-pakistan)

   A dataset detailing the districts of Pakistan.

<a id="dl"></a>

## Deep Learning

<a id="simplecnndl"></a>

### Simple CNN models - Happyface and Digit hand Signs

[![DL Code](https://img.shields.io/badge/DL--code-black?logo=github&style=for-the-badge)](https://github.com/umermjd11/DLC4W1A2) <br> 
![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white) ![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![Keras](https://img.shields.io/badge/Keras-FF0000?style=for-the-badge&logo=keras&logoColor=white)

- This repository highlights projects showcasing deep learning applications using TensorFlow and Keras.
- Focuses on convolutional neural networks (ConvNets) for image classification tasks.
- Demonstrates practical use of both the **Sequential** and **Functional** APIs for model development.

<a id="resnetdhsdl"></a>

### ResNet - Digit hand Signs

 [![Kaggle Notebook](https://img.shields.io/badge/Kaggle--Notebook-%2344BAE8.svg?&style=for-the-badge&logo=kaggle&logoColor=black)](https://www.kaggle.com/code/umermjd11/resnet-hand-digits) [![DL Code](https://img.shields.io/badge/DL--code-black?logo=github&style=for-the-badge)](https://github.com/umermjd11/DLC4M2A1) <br> 
![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white) ![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![Keras](https://img.shields.io/badge/Keras-FF0000?style=for-the-badge&logo=keras&logoColor=white)

 - The Kaggle notebook demonstrate the developement, training, and testing of ResNet Model using TensorFlow and Keras. The validation accuracy of 100% is achieved by best model using checkpoints.

<a id="tlmndl"></a>

### Transfer Learning using MobileNet - alpaca, non-alpaca dataset

 [![DL Code](https://img.shields.io/badge/DL--code-black?logo=github&style=for-the-badge)](https://github.com/umermjd11/DLC4M2A2/tree/main) <br> 
![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white) ![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![Keras](https://img.shields.io/badge/Keras-FF0000?style=for-the-badge&logo=keras&logoColor=white)

 - The project demonstrate the developement, training, and testing of MobileNet Model using TensorFlow and Keras through Transfer Learning for  alpaca, non-alpaca dataset. 

 [![Kaggle Notebook](https://img.shields.io/badge/Kaggle--Notebook-%2344BAE8.svg?&style=for-the-badge&logo=kaggle&logoColor=black)](https://www.kaggle.com/code/umermjd11/mobilenet-alpaca-non-alpaca-bc) <br> 
![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white) ![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![Keras](https://img.shields.io/badge/Keras-FF0000?style=for-the-badge&logo=keras&logoColor=white)

 - The kaggle notebook demonstrate 100% accurate MobileNet Model using TensorFlow and Keras through Transfer Learning for  alpaca, non-alpaca dataset and advanced data augmentation techniques. 

<a id="odydl"></a>

### Object Detection using yolov2

  [![DL Code](https://img.shields.io/badge/DL--code-black?logo=github&style=for-the-badge)](https://github.com/umermjd11/DLC4M3A1/blob/master/Autonomous_driving_application_Car_detection_v3tf2.ipynb) <br> 
![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white) ![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![Keras](https://img.shields.io/badge/Keras-FF0000?style=for-the-badge&logo=keras&logoColor=white) ![PIL](https://img.shields.io/badge/PIL-FF0000?style=for-the-badge&logo=pil&logoColor=white)

 - This notebook demonstrates object detection using YOLOv2, leveraging technologies such as TensorFlow for deep learning and the PIL library for image processing to identify and classify objects with bounding boxes for 80 classes supported by the COCO dataset. Users can process any input image, visualize detection results, and benefit from the model's efficiency and versatility in real-time applications.

<a id="isundl"></a>

### Image segmentation using Unet

  [![Kaggle Notebook](https://img.shields.io/badge/Kaggle--Notebook-%2344BAE8.svg?&style=for-the-badge&logo=kaggle&logoColor=black)](https://www.kaggle.com/code/umermjd11/unet-image-segmentation) <br> 
![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white) ![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![Keras](https://img.shields.io/badge/Keras-FF0000?style=for-the-badge&logo=keras&logoColor=white)
 
 - This project focuses on developing and optimizing a U-Net model for image segmentation tasks. It involves training on RGB images paired with corresponding masks to accurately segment images.


<a id="frfndl"></a>

### Face recognition using facenet

 [![DL Code](https://img.shields.io/badge/DL--code-black?logo=github&style=for-the-badge)](https://github.com/umermjd11/DLC4M4A1/blob/master/Face_Recognition.end.2024.ipynb) <br> 
![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white) ![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![Keras](https://img.shields.io/badge/Keras%20facenet-FF0000?style=for-the-badge&logo=keras&logoColor=white) ![PIL](https://img.shields.io/badge/PIL-FF0000?style=for-the-badge&logo=pil&logoColor=white)

 - This project implements a state-of-the-art facial recognition system using the FaceNet model, which generates 512-dimensional embeddings of face images to perform verification and recognition tasks. 

<a id="dlartnstdl"></a>

### DL Art - Neural Style Transfer

[![Kaggle Notebook](https://img.shields.io/badge/Kaggle--Notebook-%2344BAE8.svg?&style=for-the-badge&logo=kaggle&logoColor=black)](https://www.kaggle.com/code/umermjd11/dl-art-neural-style-transfer) <br> 
![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white) ![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![Keras](https://img.shields.io/badge/Keras-FF0000?style=for-the-badge&logo=keras&logoColor=white)
 
 - This project applies neural style transfer to blend the content of a target image with the artistic style of a reference image using deep learning techniques. By leveraging pre-trained convolutional neural networks (VGG19) for feature extraction and optimizing the generated image through a combination of content and style costs, the project generates visually compelling images that merge both elements seamlessly.

<a id="rnnscratchdl"></a>

### RNN from Scratch - Dinosaur Island
[![Kaggle Notebook](https://img.shields.io/badge/Kaggle--Notebook-%2344BAE8.svg?&style=for-the-badge&logo=kaggle&logoColor=black)](https://www.kaggle.com/code/umermjd11/rnn-scratch-dinosaurus-island) <br> 
![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) 
 
 - This project involves developing a character-level Recurrent Neural Network (RNN) from scratch to generate unique dinosaur names by training on a dataset of existing names. By learning the patterns and structures of these names, the model aims to produce innovative and safe new names for fictional dinosaurs in a creative setting.

<a id="tgtllstmdl"></a>

### Text generation - Transfer Learning - LSTM based RNN - Shakespeare Sonnet
[![Kaggle Notebook](https://img.shields.io/badge/Kaggle--Notebook-%2344BAE8.svg?&style=for-the-badge&logo=kaggle&logoColor=black)](https://www.kaggle.com/code/umermjd11/rnn-transfer-learning-shakespeare) <br> 
![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)
 
 - This project uses LSTM based RNN for character-level text generation to emulate Shakespearean-style poetry. By training on a corpus of Shakespeare's works, the model captures intricate linguistic patterns and dependencies, aiming to produce text that reflects his distinct style and structure.


<a id="mglstmdl"></a>
### Music Generation - LSTM based RNN 
[![Kaggle Notebook](https://img.shields.io/badge/Kaggle--Notebook-%2344BAE8.svg?&style=for-the-badge&logo=kaggle&logoColor=black)](https://www.kaggle.com/code/umermjd11/rnn-lstm-music-generation) [![DL Code](https://img.shields.io/badge/DL--code-black?logo=github&style=for-the-badge)](https://github.com/umermjd11/DLC5M1A3/blob/master/Improvise%20a%20Jazz%20Solo%20with%20an%20LSTM%20Network.portfolio.ipynb)<br> 
![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)
 
 - This project uses LSTM based RNN for character-level text generation to emulate Shakespearean-style poetry. By training on a corpus of Shakespeare's works, the model captures intricate linguistic patterns and dependencies, aiming to produce text that reflects his distinct style and structure.

<a id="wesdedl"></a>

### Word Embeddings - Similarity, Debiasing & Equalization
[![Code](https://img.shields.io/badge/DL--code-black?logo=github&style=for-the-badge)](https://github.com/umermjd11/DLC5M2A1/blob/master/Operations_on_word_vectors.v2a.end%20portfolio.ipynb) <br> 
![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) 

 - This project explores the identification and reduction of gender biases in word embeddings, specifically using GloVe vectors, through techniques like neutralization and equalization. It applies these methods to various words and gendered pairs, demonstrating how debiasing can mitigate implicit biases in natural language processing models.

<a id="eetewedl"></a>

### Emojifier: Enhancing Text Expressiveness with Emoji
[![DL Code](https://img.shields.io/badge/DL--code-black?logo=github&style=for-the-badge)](https://github.com/umermjd11/DLC5M2A2/blob/master/Emoji.v3a.end.portfolio.ipynb) <br> 
![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![Keras](https://img.shields.io/badge/Keras-FF0000?style=for-the-badge&logo=keras&logoColor=white) ![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)

- This project focuses on predicting emojis based on the sentiment conveyed in a sentence using word embeddings and LSTM networks. The Emojify-V1 Model uses basic word embeddings for emoji prediction, while the Emojify-V2 Model leverages LSTM networks to better understand word order and context, improving accuracy in predicting emojis even in more complex sentences.

<a id="nmtwadl"></a>

### Neural Machine Translation with Attention
[![DL Code](https://img.shields.io/badge/DL--code-black?logo=github&style=for-the-badge)](https://github.com/umermjd11/DLC5M3A1/blob/master/Neural_machine_translation_with_attention.v4a.end.portfolio.ipynb) <br> 
![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![Keras](https://img.shields.io/badge/Keras-FF0000?style=for-the-badge&logo=keras&logoColor=white) ![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)

- This project demonstrates the application of an attention-based neural network to perform sequence-to-sequence translation, using the example of date format conversion. Key features include the attention mechanism, which enables the model to selectively focus on relevant input parts for accurate output generation, and the ability to visualize attention weights, offering insights into the model's decision-making.

<a id="twddl"></a>

### Trigger word detection - from voice 
[![Kaggle Notebook](https://img.shields.io/badge/Kaggle--Notebook-%2344BAE8.svg?&style=for-the-badge&logo=kaggle&logoColor=black)](https://www.kaggle.com/code/umermjd11/trigger-word-detection) <br> 
![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white) ![Keras](https://img.shields.io/badge/Keras-FF0000?style=for-the-badge&logo=keras&logoColor=white) 
 
 - This project focuses on building a trigger word detection system using deep learning, leveraging synthetic data generation and advanced recurrent neural network architecture with GRUs for robust performance. Key features include spectrogram-based audio preprocessing, chime overlay functionality upon trigger word detection, and a customizable system capable of handling diverse audio inputs and noisy environments.

<a id="tfsdl"></a>

### Transformer from Scratch
[![DL Code](https://img.shields.io/badge/DL--code-black?logo=github&style=for-the-badge)](https://github.com/umermjd11/DLC5M4A1/blob/master/C5_W4_A1_Transformer_Subclass.v1.portfolio.ipynb) <br> 
![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![Keras](https://img.shields.io/badge/Keras-FF0000?style=for-the-badge&logo=keras&logoColor=white) ![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)

- This project implements the Transformer architecture from scratch, encompassing positional encodings, scaled dot-product attention, multi-head attention, and the complete Encoder and Decoder. It provides a detailed understanding of the fundamental components that make up the Transformer model.

<a id="epetdl"></a>

### Exploring Positional Encodings in Transformer Architectures
[![DL Code](https://img.shields.io/badge/DL--code-black?logo=github&style=for-the-badge)](https://github.com/umermjd11/DLC5M4A2/blob/master/Embedding_plus_Positional_encoding.portfolio.ipynb)  [![nbviewer](https://img.shields.io/badge/nbviewer-view-orange?logo=jupyter&style=for-the-badge)](https://nbviewer.org/github/umermjd11/DLC5M4A2/blob/master/Embedding_plus_Positional_encoding.portfolio.ipynb)
<br> 
![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![Keras](https://img.shields.io/badge/Keras-FF0000?style=for-the-badge&logo=keras&logoColor=white) ![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)

- This project investigates the role of positional encodings in Transformer models by visualizing their relational properties and their impact on semantic word embeddings. Key features include correlation and distance matrix analysis, integration with GloVe embeddings, and the ability to adjust weights to balance semantic meaning with positional context.

<a id="nerdl"></a>

### Transformer Network Application: Named-Entity Recognition (NER) 
[![Kaggle Notebook](https://img.shields.io/badge/Kaggle--Notebook-%2344BAE8.svg?&style=for-the-badge&logo=kaggle&logoColor=black)](https://www.kaggle.com/code/umermjd11/named-entity-recognition#notebook-container) <br> 
![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white) ![Hugging Face](https://img.shields.io/badge/Hugging%20Face-Transformers-blue?style=for-the-badge&logo=huggingface)
 
 - This project leverages Transformer models for Named-Entity Recognition (NER), focusing on preprocessing techniques to optimize model performance on tokenized textual data. Key features include aligning true labels with tokenized inputs and visualizing label distributions to assess prediction consistency, achieving high accuracy and F1-scores across various entity categories.

<a id="qatnadl"></a>

### Transformer Network Application: Question Answering
[![Kaggle Notebook](https://img.shields.io/badge/Kaggle--Notebook-%2344BAE8.svg?&style=for-the-badge&logo=kaggle&logoColor=black)](https://www.kaggle.com/code/umermjd11/qa-transformer) <br> 
![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white) ![Pytorch](https://img.shields.io/badge/PyTorch-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white) ![Hugging Face](https://img.shields.io/badge/Hugging%20Face-Transformers-blue?style=for-the-badge&logo=huggingface)

- This project successfully implemented and compared Transformer-based models for extractive Question Answering using Hugging Face Transformers, TensorFlow, and PyTorch, demonstrating effective fine-tuning, preprocessing, and evaluation techniques. It showcased the strengths of each framework and provided insights into applying advanced models for accurate and efficient natural language understanding.


<a id="ml"></a>

## Machine Learning

### SpaceX Falcon 9 ML Project

 [![Kaggle Notebook](https://img.shields.io/badge/Kaggle--Notebook-%2344BAE8.svg?&style=for-the-badge&logo=kaggle&logoColor=black)](https://www.kaggle.com/code/umermjd11/spacex-falcon9)[![Dash-App](https://img.shields.io/badge/Dash--App-%23575757?logo=plotly&style=for-the-badge)](https://umermjd11-spacex-falcon9-dash.hf.space/) <br>
 ![Python](https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![scikit-learn](https://img.shields.io/badge/scikit--learn-%23F7931E.svg?style=for-the-badge&logo=scikit-learn&logoColor=white) ![Plotly](https://img.shields.io/badge/Plotly-%233F4F75.svg?style=for-the-badge&logo=plotly&logoColor=white)

This notebook details an ML project focusing on **SpaceX Falcon 9 launches** that encompasses:

- **Data Collection** via API and web scraping
- **Data Wrangling** and **Exploratory Data Analysis (EDA)**
- **Visualization** and **Interactive Dashboards** using Plotly Dash and Folium
- **Predictive Analysis** through classification techniques

<a id="eda"></a>

## Exploratory Data Analysis

### Tesla and GameStop Stock/Revenue Data and Dashboard
  [![Kaggle Notebook](https://img.shields.io/badge/Kaggle--Notebook-%2344BAE8.svg?&style=for-the-badge&logo=kaggle&logoColor=black)](https://www.kaggle.com/code/umermjd11/stock-revenue-data-and-dashboard)

This notebook details an exploratory data analysis on historical stock data focusing on **Tesla and GameStop Stock/Revenue Data** that encompasses:


- **Fetch Data**: Utilizing the `yfinance` library to extract stock data for your company of interest
- **Analyze**: Explore key metrics, visualize trends, and draw insights from the data.
- **Report Findings**:  Summarize the analysis and trends in alignment with real-world market behavior and financial performance.


### Socioeconomic Indicators in Chicago (2008-2012)
 [![Kaggle Notebook](https://img.shields.io/badge/Kaggle--Notebook-%2344BAE8.svg?&style=for-the-badge&logo=kaggle&logoColor=black)](https://www.kaggle.com/code/umermjd11/eda-chicago-socioecnomics-1)

This notebook presents a comprehensive exploratory data analysis (EDA) of **socioeconomic indicators in Chicago from 2008 to 2012**. Through a combination of visualizations and statistical summaries, this notebook aims to uncover trends and insights related to Chicago's socioeconomic landscape during the specified period. The analysis includes:

- **Pairplots**: Visualizing relationships between multiple variables.
- **Heatmaps**: Illustrating data correlation and distributions.
- **Correlation Matrix**: Examining relationships between different socioeconomic features.
- **Descriptive Statistics**: Summarizing key metrics of the dataset.
- **Detailed Analysis**: In-depth exploration of the correlation matrix for various features.


### Ecommerce Best Selling Category Analysis 
 [![Kaggle Notebook](https://img.shields.io/badge/Kaggle--Notebook-%2344BAE8.svg?&style=for-the-badge&logo=kaggle&logoColor=black)](https://www.kaggle.com/umermjd11/ecommerce-best-selling-category) [![Kaggle Dataset](https://img.shields.io/badge/Kaggle--Dataset-%2344BAE8.svg?&style=for-the-badge&logo=kaggle&logoColor=black)](https://www.kaggle.com/zusmani/pakistans-largest-ecommerce-dataset)

This notebook provides a detailed analysis of **Pakistan's Largest E-Commerce Dataset** that encompasses:

* **Data Loading:** Importing and cleaning the dataset.
* **Data Analysis:** Analyzing order quantities and visualizing trends by category and year.
* **Key Insights:** Identifying best-selling categories and understanding data distribution.


### Pakistan-PHD Country Directory (PCD) - EDA  
 [![Kaggle Notebook](https://img.shields.io/badge/Kaggle--Notebook-%2344BAE8.svg?&style=for-the-badge&logo=kaggle&logoColor=black)](https://www.kaggle.com/umermjd11/eda-pcd) [![Kaggle Dataset](https://img.shields.io/badge/Kaggle--Dataset-%2344BAE8.svg?&style=for-the-badge&logo=kaggle&logoColor=black)](https://www.kaggle.com/umermjd11/pakistanphd-country-directory-pcd)

This notebook focuses on **exploratory data analysis (EDA) of the Pakistan-PHD country directory (PCD)**, offering:

* **PhD Production:** Overview of PhD production trends in Pakistan.
* **Subject Distribution:** Analysis of popular PhD subjects.
* **University Performance:** Comparison of university performance based on PhD output.


<a id="dashboard"></a>
## Dashboard & Visualization Projects

### Sales and Service Analysis Report for SwiftAuto Traders - Looker Dashboard Project
[![Looker Report](https://img.shields.io/badge/Looker--Report-blue?logo=looker&style=for-the-badge&logoColor=white)](https://lookerstudio.google.com/reporting/c2f1b72f-b14a-431f-a57e-07f6fc78970d)


This Looker report captures the detailed analysis and visualizations for both the Sales and Service dashboards, allowing for a comprehensive view of the performance metrics at SwiftAuto Traders.

This report presents an analysis of car sales and profits for each dealer at SwiftAuto Traders. The analysis aims to provide insights into key performance indicators (KPIs) that can assist in making informed business decisions. The report is divided into two main sections: **Sales** and **Service**.

#### Sales Dashboard

##### KPI Metrics
- **Total Profit:** $X.XX million
- **Total Quantity Sold:** Y units
- **Average Quantity Sold:** Z units

##### Visualizations
1. Quantity Sold by Model  
2. Profit by Dealer ID

#### Service Dashboard

##### Visualizations
1. Number of Recalls per Model
2. Customer Sentiment Analysis
3. Monthly Car Sales vs. Profit
4. Recalls by Model and Affected System


### Products and Sales Analysis Report for Customer Loyality Program - Looker Dashboard Project
[![Looker Report](https://img.shields.io/badge/Looker--Report-blue?logo=looker&style=for-the-badge&logoColor=white)](https://lookerstudio.google.com/reporting/67fb7926-d78a-40d4-9d30-ee42b3945d6e)

#### KPI Metrics
- **Total Revenue:** $X.XX million
- **Total Quantity Sold:** Y units

#### Visualizations
1. Line Chart - Quantity Sold of d/f Product lines by Year  
1. Bar Chart - Total Quantity Sold of to Male or female customers - Gender Slicer 
1. Line and bar chart for average unit sale price and total revenue with product line slicer.
1. Quantity Sold of d/f product lines on world map
1. heat map of quantity sold on world map.
1. treemap of quantity sold and revenue by country, state, and city.
1. Word cloud of revenue by state or province.
1. Bubble chart of revenue by loyality status and product line.

<a id="web3"></a>

Blockchain and Smart Contracts
===========

### FL-Incentivizer
   [![FL-Incentivizer](https://img.shields.io/badge/IEEE--link-007ACC?style=for-the-badge&logo=ieee&logoColor=white)](https://ieeexplore.ieee.org/document/10012365) [![Smart Contract Code](https://img.shields.io/badge/Smart%20Contracts--Code-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/umermajeedkhu/FL-Incentivizer)
   [![FLNFTC: Sepolia Ether Scan](https://img.shields.io/badge/FLNFTC-Sepolia%20EtherScan-8A2BE2?style=for-the-badge&logo=ethereum&logoColor=white)](https://sepolia.etherscan.io/address/0x51676b3077807AB483e276E5d31AaB4eC00db067)
   [![FLTPC: Sepolia Ether Scan](https://img.shields.io/badge/FLTPC-Sepolia%20EtherScan-8A2BE2?style=for-the-badge&logo=ethereum&logoColor=white)](https://sepolia.etherscan.io/address/0x0Ec67d3fBa044F609cb34E84A46f8d5BD21D6a69)
   [![FLTC: Sepolia Ether Scan](https://img.shields.io/badge/FLTC-Sepolia%20EtherScan-8A2BE2?style=for-the-badge&logo=ethereum&logoColor=white)](https://sepolia.etherscan.io/address/0xd6846E68694A029E4158a21CB2158957482D5e97) <br>
   ![ERC20](https://img.shields.io/badge/ERC20-0033CC?style=for-the-badge&logo=ethereum&logoColor=white)
   ![ERC721](https://img.shields.io/badge/ERC721-0033CC?style=for-the-badge&logo=ethereum&logoColor=white)
   ![Hardhat](https://img.shields.io/badge/Hardhat-FF9E0F?style=for-the-badge&logo=hardhat&logoColor=black)
   ![ethers.js](https://img.shields.io/badge/ethers.js-764ABC?style=for-the-badge&logo=javascript&logoColor=white)
   - Created ERC20 and ERC721 based tokens to incentivize local models training and global model trading respectively.

### Whitelist-Dapp
   [![Vercel-Dapp](https://img.shields.io/badge/Vercel--DApp-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://dappwhitelist-umermjd11.vercel.app/) 
   [![hardhat Code](https://img.shields.io/badge/hardhat--Code-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/umermjd11/lw3sophomoreWLC) 
   [![DApp Code](https://img.shields.io/badge/DApp--Code-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/umermjd11/Dappwhitelist) 
   [![Sepolia Ether Scan](https://img.shields.io/badge/Whitelist-Sepolia%20Ether%20Scan-8A2BE2?style=for-the-badge&logo=ethereum&logoColor=white)](https://sepolia.etherscan.io/address/0xD98eA6f55AE77bdE11556A9BE77647C5DCA16200) <br>
   ![React.js](https://img.shields.io/badge/React.js-61DAFB?style=for-the-badge&logo=react&logoColor=black) 
   ![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white) 
   ![ethers.js](https://img.shields.io/badge/ethers.js-764ABC?style=for-the-badge&logo=javascript&logoColor=white) 
   ![Web3Modal](https://img.shields.io/badge/Web3Modal-000000?style=for-the-badge&logo=web3&logoColor=white)

   - This DApp whitelists up to 10 addresses for the presale of NFTs.

### NFT Collection

[![Vercel-Dapp](https://img.shields.io/badge/Vercel--DApp-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://nftcollectionlw3io.vercel.app/)   [![hardhat Code](https://img.shields.io/badge/hardhat--Code-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/umermjd11/LW3SnftCollectionHardhat) 
[![DApp Code](https://img.shields.io/badge/DApp--Code-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/umermjd11/NFTcollectionlw3io) 
[![Sepolia Ether Scan](https://img.shields.io/badge/CryptoDevs-Sepolia%20Ether%20Scan-8A2BE2?style=for-the-badge&logo=ethereum&logoColor=white)](https://sepolia.etherscan.io/address/0xbe84C7F4Ef89703A8E6406a10b33fFd614CF97f2) <br>
![React.js](https://img.shields.io/badge/React.js-61DAFB?style=for-the-badge&logo=react&logoColor=black) 
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white) 
![ethers.js](https://img.shields.io/badge/ethers.js-764ABC?style=for-the-badge&logo=javascript&logoColor=white) 
![Web3Modal](https://img.shields.io/badge/Web3Modal-000000?style=for-the-badge&logo=web3&logoColor=white)

- This DApp mints up to 20 NFTs. It allows only whitelisted addresses from the Whitelist-DApp to mint NFTs during the presale period. After the presale ends, anyone can mint publicly.


### Basic DApp

[![Vercel-DApp](https://img.shields.io/badge/Vercel--DApp-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://learnweb3fresh-dapp.vercel.app/) [![DApp Code](https://img.shields.io/badge/DApp--Code-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/umermjd11/learnweb3freshDapp)  [![Sepolia Ether Scan](https://img.shields.io/badge/MoodDiary-Sepolia%20Ether%20Scan-8A2BE2?style=for-the-badge&logo=ethereum&logoColor=white)](https://sepolia.etherscan.io/address/0x45a3093ab4b1c5621b62000008d1ed5065711872)  <br>
![ethers.js](https://img.shields.io/badge/ethers.js-764ABC?style=for-the-badge&logo=javascript&logoColor=white)

- This DApp allows users to set their mood in a smart contract.


### ERC20 Based Cryptocurrency

[![Smart Contract Code](https://img.shields.io/badge/Smart%20Contract--Code-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/umermjd11/learnweb3freshERC20)  [![Sepolia Ether Scan](https://img.shields.io/badge/LW3Token-Sepolia%20Ether%20Scan-8A2BE2?style=for-the-badge&logo=ethereum&logoColor=white)](https://sepolia.etherscan.io/address/0x07C0a3c4F471F179523CDe40C880A703Ce5e8793)  <br>
![ERC20](https://img.shields.io/badge/ERC20-000000?style=for-the-badge&logo=ethereum&logoColor=white) ![Remix IDE](https://img.shields.io/badge/Remix%20IDE-000000?style=for-the-badge&logo=javascript&logoColor=white)  ![MetaMask](https://img.shields.io/badge/MetaMask-F6851B?style=for-the-badge&logo=metamask&logoColor=white)

- This project involves creating a fungible token following the ERC-20 standard as a custom cryptocurrency.


### Basic NFT Contract

[![Smart Contract Code](https://img.shields.io/badge/Smart%20Contract--Code-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/umermjd11/learnweb3freshNFTtutorial) [![Sepolia Ether Scan](https://img.shields.io/badge/NFTee-Sepolia%20Ether%20Scan-8A2BE2?style=for-the-badge&logo=ethereum&logoColor=white)](https://sepolia.etherscan.io/address/0x94427d3183A522Ee6989F0a2b6314e186d7Ce90F) <br>
![ERC721](https://img.shields.io/badge/ERC721-000000?style=for-the-badge&logo=ethereum&logoColor=white) ![hardhat](https://img.shields.io/badge/hardhat-000000?style=for-the-badge&logo=hardhat&logoColor=white)

- This project focuses on building a basic NFT (Non-Fungible Token) contract on the Ethereum network using Hardhat and OpenZeppelin Contracts.


