# 🎬 Movie Blog

> Uma aplicação moderna de blog sobre filmes construída com Next.js 14+ e arquitetura App Router

## 🏗️ Arquitetura Técnica

### Stack Principal

- **Framework**: Next.js 14+ com App Router
- **Linguagem**: TypeScript para type safety
- **Estilização**: PostCSS para processamento de CSS
- **Testes**: Jest com configuração customizada
- **Linting**: ESLint com configuração moderna (ESM)

### Características Arquiteturais

#### 🔧 **Developer Experience**

- **TypeScript**: Type safety em todo o codebase
- **Hot Reload**: Atualizações instantâneas durante desenvolvimento
- **ESLint**: Análise estática de código com regras modernas
- **Jest**: Framework de testes com configuração customizada

#### 📦 **Build System**

- **Next.js Build**: Sistema de build otimizado
- **PostCSS**: Processamento avançado de CSS
- **Environment Variables**: Configuração via `.env`

## 🚀 Como Executar

### Pré-requisitos

- Node.js 18+
- npm

### Instalação

```bash
# Clone o repositório
git clone <repository-url>
cd movie-blog

# Instale as dependências
npm install
```

### Desenvolvimento

```bash
# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) para ver a aplicação.

### Build de Produção

```bash
# Build para produção
npm run build

# Inicie o servidor de produção
npm run start
```

## 🧪 Testes

### Configuração de Testes

O projeto utiliza Jest com as seguintes configurações:

- **Setup**: [`jest.setup.js`](jest.setup.js) para configuração global
- **Config**: [`jest.config.js`](jest.config.js) para configuração do Jest
- **Coverage**: Relatórios automáticos na pasta `coverage/`

### Executando Testes

```bash
# Executar todos os testes
npm test

# Executar testes em modo watch
npm run test:watch

# Executar testes com coverage
npm run test:coverage
```

## 🔧 Configurações Técnicas

### TypeScript

- **Config**: [`tsconfig.json`](tsconfig.json) com configurações otimizadas
- **Next.js Types**: [`next-env.d.ts`](next-env.d.ts) para tipos do Next.js

### ESLint

- **Config Moderna**: [`eslint.config.mjs`](eslint.config.mjs) em formato ESM
- **Regras Customizadas**: Adaptadas para Next.js e TypeScript

### PostCSS

- **Config**: [`postcss.config.mjs`](postcss.config.mjs) para processamento de CSS
- **Plugins**: Configurações otimizadas para produção

### Next.js

- **Config**: [`next.config.ts`](next.config.ts) em TypeScript
- **App Router**: Estrutura moderna de roteamento

## 📁 Estrutura de Desenvolvimento

```
src/
├── app/                    # App Router pages, api e layouts
├── assets/                 # Assets do projeto
├── components/             # Componentes React reutilizáveis
├── containers/             # Containeres utilizados nas pages
|   ├── X/container/        # Lógica embutida do container
|   └── X/presentation/     # Apresentação do container
├── hooks/                  # Hooks com lógica do projeto
├── lib/                    # Configurações de http
├── services/               # Serviços do projeto
├── types/                  # Definições de tipos TypeScript
└── utils/                  # Utilitários em geral
```

## 🔐 Variáveis de Ambiente

Crie um arquivo [`.env.local`](.env.local) baseado no [`.env`](.env):

```bash
# API Keys
NEXT_PUBLIC_OMDB_API_KEY=your_api_url
```

## 📚 Scripts Disponíveis

```json
{
  "dev": "Inicia servidor de desenvolvimento",
  "build": "Gera build de produção",
  "start": "Inicia servidor de produção",
  "lint": "Executa ESLint",
  "test": "Executa testes com Jest",
  "test:watch": "Executa testes com Jest observando se há mudanças e executando quando necessário",
  "test:coverage": "Executa testes com Jest verificando a cobertura configurada no jest.config.js"
}
```

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Add: nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

---

**Desenvolvido com ❤️ e Next.js**
