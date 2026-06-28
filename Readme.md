🛡️ Reputation & Fraud Detection System
Um sistema de reputação de entidades (e-commerce/serviços) com motor de detecção de fraudes em tempo real. Este projeto foi desenhado para alta escalabilidade, utilizando uma arquitetura orientada a eventos para garantir que a análise de risco não impacte a performance da API.

🏗️ Arquitetura do Sistema
O sistema separa a ingestão de dados da análise complexa, utilizando uma fila (BullMQ) para processamento assíncrono.

🛠️ Stack Tecnológica
Node.js & TypeScript: Linguagem principal para segurança de tipos.

PostgreSQL: Armazenamento relacional robusto.

Redis & BullMQ: Orquestração de filas e processamento distribuído.

Zod: Validação rigorosa de esquemas (garantia de dados íntegros).

Docker: Infraestrutura isolada para o banco de dados e cache.

⚙️ Principais Funcionalidades
Score Dinâmico: Cálculo de reputação ponderado pela confiabilidade do usuário (trust_score).

Detecção de Fraude:

Validação de IP Address e Device ID.

Análise de comportamento geográfico via location.

Bloqueio preventivo de avaliações suspeitas via is_flagged.

Escalabilidade: Processamento de fraude totalmente background, permitindo que a API responda instantaneamente (HTTP 202).

📂 Estrutura do Projeto
Plaintext
reputation-system/
├── src/
│   ├── config/       # Configuração (Redis)
│   ├── controllers/  # Camada de API (Recebe e valida avaliações)
│   ├── db/           # Script de migração e inicialização (init_db.ts)
│   ├── queues/       # Definição das filas BullMQ
│   └── server.ts     # Ponto de entrada da API
├── docker-compose.yml # Infraestrutura (Postgres + Redis)
└── package.json
🚀 Como Correr o Projeto
Instalar Dependências:

Bash
npm install
Subir a Infraestrutura (Docker):

Bash
docker-compose up -d
Inicializar o Banco de Dados:

Bash
npx ts-node src/db/init_db.ts
Rodar a API:

Bash
npm run dev
🧪 Exemplo de Uso (API)
Dispare uma avaliação para validar o motor:

Bash
curl -X POST http://localhost:3000/ratings \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "uuid-do-usuario",
    "entity_id": "uuid-da-entidade",
    "value": 5,
    "ip_address": "192.168.1.1",
    "device_id": "mobile-iphone-15",
    "location": { "lat": -23.5, "long": -46.6 }
  }'
🎓 Aprendizados
Este projeto demonstra domínio sobre:

Engenharia de Performance: Uso de filas para reduzir a latência de endpoints.

Integridade de Dados: Garantia de esquemas rígidos e validação rigorosa.

Segurança: Implementação de camadas de detecção de fraude antes da persistência final dos scores.