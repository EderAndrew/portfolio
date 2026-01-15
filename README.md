# DevPortfolio

Portfólio pessoal desenvolvido com Next.js, apresentando habilidades técnicas, projetos e informações profissionais de forma moderna e responsiva.

## 🚀 Tecnologias Utilizadas

### Core
- **[Next.js 16.1.1](https://nextjs.org/)** - Framework React para produção
- **[React 19.2.3](https://react.dev/)** - Biblioteca JavaScript para interfaces
- **[TypeScript 5.9.3](https://www.typescriptlang.org/)** - Superset JavaScript com tipagem estática

### Estilização
- **[Tailwind CSS 4](https://tailwindcss.com/)** - Framework CSS utility-first
- **[PostCSS](https://postcss.org/)** - Ferramenta para transformar CSS
- **[tw-animate-css](https://www.npmjs.com/package/tw-animate-css)** - Animações CSS para Tailwind

### Internacionalização
- **[next-intl 4.7.0](https://next-intl-docs.vercel.app/)** - Internacionalização para Next.js
  - Suporte para Português (pt-BR) e Inglês (en)

### Gerenciamento de Estado
- **[Zustand 5.0.10](https://zustand-demo.pmnd.rs/)** - Biblioteca de gerenciamento de estado leve

### UI Components
- **[Radix UI](https://www.radix-ui.com/)** - Componentes acessíveis e sem estilo
  - `@radix-ui/react-dropdown-menu` - Menu dropdown
  - `@radix-ui/react-navigation-menu` - Menu de navegação
  - `@radix-ui/react-separator` - Separador visual
  - `@radix-ui/react-slot` - Componente Slot
- **[shadcn/ui](https://ui.shadcn.com/)** - Componentes UI baseados em Radix UI
- **[Lucide React](https://lucide.dev/)** - Biblioteca de ícones

### Temas
- **[next-themes 0.4.6](https://github.com/pacocoursey/next-themes)** - Suporte a tema dark/light com detecção automática do sistema

### Utilitários
- **[class-variance-authority](https://cva.style/)** - Gerenciamento de variantes de classes
- **[clsx](https://github.com/lukeed/clsx)** - Utilitário para construir strings de classes
- **[tailwind-merge](https://github.com/dcastil/tailwind-merge)** - Merge inteligente de classes Tailwind

### Desenvolvimento
- **[ESLint](https://eslint.org/)** - Linter para JavaScript/TypeScript
- **[eslint-config-next](https://nextjs.org/docs/app/building-your-application/configuring/eslint)** - Configuração ESLint para Next.js

## 📁 Estrutura do Projeto

```
devportfolio/
├── public/                 # Arquivos estáticos
│   └── images/            # Imagens do projeto
├── src/
│   ├── app/               # App Router do Next.js
│   │   ├── layout.tsx    # Layout raiz
│   │   ├── page.tsx      # Página principal
│   │   └── globals.css   # Estilos globais
│   ├── components/        # Componentes React
│   │   ├── ui/           # Componentes UI reutilizáveis
│   │   ├── skills/       # Componentes de habilidades
│   │   └── interests/    # Componentes de interesses
│   ├── lib/              # Utilitários e helpers
│   ├── messages/         # Arquivos de tradução
│   │   ├── pt-BR.json    # Traduções em português
│   │   └── en.json       # Traduções em inglês
│   ├── stores/           # Stores Zustand
│   └── types/            # Definições TypeScript
├── components.json        # Configuração shadcn/ui
├── next.config.ts         # Configuração Next.js
├── postcss.config.mjs     # Configuração PostCSS
├── tsconfig.json         # Configuração TypeScript
└── package.json          # Dependências do projeto
```

## 🎨 Funcionalidades

- ✅ **Design Responsivo** - Adaptável a diferentes tamanhos de tela
- ✅ **Tema Dark/Light** - Alternância entre temas com detecção automática do sistema
- ✅ **Internacionalização** - Suporte para Português e Inglês
- ✅ **Seções do Portfólio**:
  - Hero/Introdução
  - Sobre Mim
  - Habilidades Técnicas
  - Interesses
  - Contato
  - Footer
- ✅ **Componentes Acessíveis** - Baseados em Radix UI
- ✅ **Otimização de Performance** - Next.js com otimizações automáticas

## 🛠️ Instalação e Uso

### Pré-requisitos

- Node.js 18+ 
- pnpm (ou npm/yarn)

## 🌐 Internacionalização

O projeto utiliza `next-intl` para suportar múltiplos idiomas. As traduções estão localizadas em:
- `src/messages/pt-BR.json` - Português (Brasil)
- `src/messages/en.json` - Inglês

O idioma é gerenciado através de uma store Zustand (`src/stores/locale-store.ts`).

## 🎯 Próximos Passos

- [ ] Adicionar seção de projetos
- [ ] Implementar animações mais elaboradas
- [ ] Adicionar mais idiomas
- [ ] Otimizar imagens e assets
- [ ] Implementar testes

## 📄 Licença

Este projeto é privado e pessoal.

---

Desenvolvido com ❤️ usando Next.js e TypeScript
