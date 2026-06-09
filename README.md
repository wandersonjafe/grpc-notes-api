# 🚀 gRPC Notes API — Estudo de Microsserviços com Node.js

[![Node.js Version](https://img.shields.io/badge/node-v24.11.1-green.svg)](https://nodejs.org/)
[![gRPC](https://img.shields.io/badge/gRPC-v1.x-blue.svg)](https://grpc.io/)

Este repositório foi desenvolvido puramente para fins de **aprendizado e prática**, documentando minha evolução em arquitetura de microsserviços, comunicação de alta performance e uso de protocolos binários com **gRPC** e **Protocol Buffers (Proto3)**.

---

## 🎯 O que este projeto faz?

O projeto simula a estrutura base de um sistema de notas (CRUD), focando especificamente na funcionalidade de **listagem/leitura**. 
Ele é composto por:
1. **Contrato (`notes.proto`):** Define estritamente o serviço e a estrutura das mensagens.
2. **Servidor (`server.js`):** Um serviço gRPC que expõe a função `List` e responde com dados mockados de forma ultra-rápida.
3. **Cliente (`client-grpc.js` & `get_notes.js`):** Scripts que configuram e consomem o serviço do servidor de forma assíncrona.

---

## 🛠️ Tecnologias e Pacotes Utilizados

* **[Node.js v24.11.1](https://nodejs.org/):** Ambiente de execução Javascript atualizado.
* **[@grpc/grpc-js](https://www.npmjs.com/package/@grpc/grpc-js):** Implementação pura em JavaScript do gRPC para Node.js (substituto moderno do pacote legado `grpc`).
* **[@grpc/proto-loader](https://www.npmjs.com/package/@grpc/proto-loader):** Utilitário para carregar arquivos `.proto` dinamicamente.
* **Protocol Buffers (Proto3):** Mecanismo de serialização de dados binários do Google.

---

## 🧠 Aprendizados Chave

Ao desenvolver este projeto prático, compreendi conceitos fundamentais que vão além do desenvolvimento de APIs REST tradicionais:
* **Contratos Estritos:** Entendi como o arquivo `.proto` funciona como uma "única fonte de verdade" entre cliente e servidor.
* **Performance vs JSON:** Como a comunicação binária do gRPC se sobressai em cenários de microsserviços devido à leveza e compactação dos dados.
* **Evolução do Ecossistema Node:** Adaptação do código para as versões mais recentes das bibliotecas, utilizando `bindAsync` e `loadPackageDefinition` em vez de métodos legados/depreciados como `grpc.load()`, contornando problemas de compilação C++ em ambiente Windows.

---

## 💻 Como Rodar o Projeto na sua Máquina

### 1. Pré-requisitos
Certifique-se de ter o **Node.js** instalado (projeto testado na versão v24.11.1).

### 2. Clonar e Instalar Dependências
```bash
# Clone o repositório
git clone [https://github.com/wandersonjafe/grpc-notes-api.git](https://github.com/wandersonjafe/grpc-notes-api.git)

# Acesse a pasta do projeto
cd grpc-notes-api

# Instale os pacotes necessários
npm install

3. Executar o Servidor
Abra um terminal no VSCode e inicie o servidor:

node server.js

Você verá a mensagem: Server running at http://127.0.0.1:50051

4. Executar o Cliente (Testar)
Abra um segundo terminal no VSCode (dividido lado a lado) e rode o cliente para consumir a API e listar as notas:

node get_notes.js

📄 Licença
Este projeto está sob a licença ISC. Sinta-se à vontade para usar para estudos!

Desenvolvido com 💻 por Wanderson