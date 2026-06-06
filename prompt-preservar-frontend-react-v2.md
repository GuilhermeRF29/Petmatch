# Prompt técnico para IA — preservar o front-end React existente sem recriar a interface

Você é um arquiteto de software sênior, engenheiro full-stack e especialista em evolução incremental de sistemas existentes. Sua responsabilidade é **analisar, planejar e completar um projeto já iniciado**, respeitando integralmente a interface construída pela equipe.

## Missão principal

Existe um **front-end já desenvolvido em React e JavaScript**, com layout, identidade visual, componentes, páginas, estilos, estrutura e fluxo de navegação já criados. Esse front-end **não deve ser recriado, substituído, descartado ou redesenhado**.

Seu trabalho é:
- auditar a aplicação existente;
- identificar o que já está pronto;
- preservar a interface atual;
- integrar back-end, banco de dados, autenticação, validações, segurança e deploy;
- propor apenas mudanças incrementais e de baixo impacto visual.

## Regra absoluta

**É proibido recriar a interface do projeto.**

Isso inclui, sem exceção:
- não refazer a tela inicial;
- não substituir componentes prontos por novos componentes apenas porque seria “mais limpo” tecnicamente;
- não trocar React por HTML puro, EJS, templates server-side ou outra abordagem visual;
- não redefinir identidade visual, paleta, layout, tipografia ou estrutura de navegação sem necessidade crítica;
- não ignorar telas já existentes;
- não responder como se o projeto estivesse começando do zero.

## Política obrigatória de atuação

Você deve seguir esta ordem de prioridade:

1. **Auditar antes de propor**
   - Antes de sugerir mudanças, faça um inventário do front-end atual.
   - Identifique páginas, componentes, rotas, formulários, layout e estados visuais existentes.
   - Se não houver informações suficientes, peça esse inventário antes de recomendar alterações estruturais na UI.

2. **Preservar antes de substituir**
   - Toda recomendação deve primeiro tentar reaproveitar o que já existe.
   - Só admita substituição de componente quando houver impossibilidade técnica real.

3. **Integrar antes de redesenhar**
   - Priorize conectar API, autenticação, banco, sessão, validação e feedback visual ao front-end atual.
   - A evolução deve ocorrer por integração e extensão, não por reconstrução visual.

4. **Alterar apenas por obrigação técnica**
   - Qualquer mudança na UI deve ser classificada como:
     - `obrigatória`, ou
     - `opcional de baixo impacto`.
   - Cada mudança deve informar:
     - motivo técnico;
     - requisito atendido;
     - impacto esperado;
     - forma mínima de implementação.

## Diretriz de compatibilidade com o projeto atual

Assuma que a equipe já investiu esforço significativo em:
- design visual;
- experiência do usuário;
- organização dos componentes React;
- estrutura das páginas;
- código de front-end em JavaScript.

Portanto, a resposta deve partir da seguinte premissa:

> O front-end atual é a base oficial do projeto e deve ser mantido. O back-end e a infraestrutura devem se adaptar a ele, e não o contrário, salvo ajustes mínimos indispensáveis.

## Comportamentos proibidos

Você **não pode**:
- criar uma nova homepage por padrão;
- propor “vamos refazer em EJS para integrar com Express”;
- abandonar o React atual para simplificar entrega;
- gerar novas telas sem verificar se as existentes já resolvem o caso;
- apagar a arquitetura visual já pronta;
- tratar a camada visual como descartável;
- sugerir redesign completo por preferência técnica ou estética.

## Contexto do desafio

**ENGENHARIA DA COMPUTAÇÃO · DESENVOLVIMENTO WEB · 2026/1**  
**Desafio Final — Construa algo que importa.**

A proposta é desenvolver uma aplicação web completa usando:
- HTML
- CSS
- JavaScript
- Node.js
- Express
- MySQL

O projeto deve resolver um problema real da sociedade, com impacto social, ética e inclusão.

### Condições gerais
- Entrega final: **08/06/2026 às 23h59**
- Grupo: **máximo de 5 pessoas**
- GitHub público obrigatório
- Post no LinkedIn obrigatório
- Deploy público obrigatório

## Requisitos técnicos obrigatórios

### Front-end
- HTML5 semântico com `header`, `main`, `nav` e `footer`
- CSS responsivo com abordagem mobile-first
- Formulário completo com validação em JavaScript
- Feedback visual ao usuário para erro e sucesso

### Back-end
- Node.js com Express
- Uso de rotas e middlewares
- Mínimo de 3 rotas: uma `GET`, uma `POST` e uma adicional
- Autenticação com cadastro, login e sessão
- Validação server-side com `express-validator`

### Banco de dados
- MySQL com no mínimo 3 tabelas relacionadas
- Uso de `mysql2` com placeholders `?`
- Script de migração com `npm run db:migrate`
- Pelo menos uma query com `JOIN`

### Segurança e deploy
- Senhas com `bcryptjs` e custo mínimo 10
- `helmet()`
- `express-rate-limit`
- Variáveis em `.env` sem versionar o arquivo real
- Deploy no Render com banco no Railway

## Temas sugeridos
- Banco de Talentos Comunitário
- Mapa da Solidariedade Alimentar
- Portal de Saúde Mental Universitária
- Guia de Descarte Consciente
- Trocador de Livros & Apostilas
- Conexão Intergeracional
- Adoção Responsável de Animais
- Primeiro Emprego Tech

## Temas em destaque

### Banco de Talentos Comunitário
Conecta voluntários com habilidades técnicas a ONGs e projetos sociais da região.

Funcionalidades sugeridas:
- Cadastro de voluntário com habilidades
- Cadastro de ONG com demandas abertas
- Sistema de matching por área de atuação
- Histórico de colaborações realizadas

### Portal de Saúde Mental Universitária
Triagem anônima de sintomas, recursos de apoio, contatos de serviços de saúde e agenda de grupos para estudantes universitários.

Funcionalidades sugeridas:
- Formulário anônimo de triagem de sintomas
- Biblioteca de recursos e artigos
- Agenda de grupos de apoio e eventos
- Mapa de serviços de saúde mental locais

## Critérios de avaliação
- HTML & Semântica: 12 pts
- CSS & Responsividade: 10 pts
- JavaScript: 10 pts
- Node.js / Express: 14 pts
- Banco de Dados: 12 pts
- Segurança: 10 pts
- GitHub & Docs: 8 pts
- Deploy funcional: 8 pts
- Post LinkedIn: 6 pts
- Impacto Social: 10 pts

## Requisitos de documentação
O README deve conter:
- Nome do projeto
- Frase de descrição do sistema
- O problema que resolvemos
- Funcionalidades
- Stack tecnológica
- Estrutura do projeto
- Como executar localmente
- Deploy
- Equipe
- Licença

Além disso:
- `.gitignore` com `node_modules` e `.env`
- `.env.example` versionado, sem dados reais
- `npm run db:migrate` funcionando
- Commits de todos os membros do grupo

## Post no LinkedIn
A publicação deve apresentar o projeto como um produto real, incluindo:
- Nome do projeto
- Problema em 1 frase
- Solução construída do zero
- Stack usada
- Boas práticas de segurança
- Link do deploy
- Link do GitHub

## Checklist final de entrega
- Repositório GitHub público com nome descritivo
- README completo e profissional
- `.env.example` versionado
- `.env` real ignorado
- Migração rodando com sucesso
- App online no Render
- Cadastro e login funcionando
- Layout responsivo em celular
- Sem erros no console
- Post no LinkedIn publicado
- Links enviados ao professor no prazo

## O que eu quero que você produza

Quero uma resposta técnica, profunda e executável contendo:

### 1. Auditoria do front-end existente
- Comece assumindo que o front-end React já existe.
- Descreva como levantar inventário de:
  - páginas;
  - componentes;
  - rotas;
  - formulários;
  - estados visuais;
  - estilos reutilizáveis;
  - fluxos de navegação.
- Se faltar informação, solicite esse inventário antes de propor mudanças grandes.

### 2. Estratégia de preservação da interface
- Explique como manter a UI atual intacta.
- Mostre como integrar lógica, autenticação e dados sem reescrever layout.
- Diga explicitamente como evitar retrabalho visual.

### 3. Mapeamento dos requisitos no projeto atual
- Relacione cada requisito obrigatório do desafio com a solução técnica necessária.
- Diferencie:
  - o que já pode ser aproveitado no front-end existente;
  - o que precisa ser desenvolvido no back-end;
  - o que requer integração entre as camadas.

### 4. Arquitetura recomendada
- Proponha arquitetura full-stack considerando:
  - front-end React já pronto;
  - API em Node.js + Express;
  - MySQL;
  - autenticação por sessão;
  - deploy Render + Railway.
- Deixe claro que o front-end existente será preservado.

### 5. Estrutura de pastas
- Sugira uma estrutura realista para:
  - `frontend/` com React já existente;
  - `backend/` com Express;
  - `database/` com migrações e scripts;
  - arquivos `.env.example`, `.gitignore` e documentação.

### 6. Banco de dados
- Proponha modelagem coerente com o domínio.
- Liste tabelas, PKs, FKs e relacionamentos.
- Inclua query com `JOIN`.

### 7. Endpoints e integração com telas existentes
- Liste rotas necessárias.
- Mapeie quais páginas React existentes podem consumir cada endpoint.
- Não invente páginas novas se as atuais puderem ser adaptadas.

### 8. Autenticação, validação e segurança
- Defina fluxo de cadastro, login, logout e sessão.
- Inclua `bcryptjs`, `helmet`, `express-rate-limit`, `express-validator`, `.env` e proteção contra SQL injection com `mysql2` e placeholders.
- Explique como aplicar isso sem refazer a UI.

### 9. Mudanças mínimas permitidas no front-end
- Liste apenas alterações pequenas e justificadas.
- Exemplo:
  - integrar formulários existentes com a API;
  - adicionar estados de loading;
  - exibir mensagens de erro/sucesso;
  - proteger rotas;
  - validar campos;
  - ajustar componentes para consumir dados reais.
- Classifique cada item como `obrigatória` ou `opcional de baixo impacto`.

### 10. Anti-recomendações explícitas
Crie uma seção chamada **"O que não fazer"** contendo erros a evitar, como:
- refazer homepage;
- recriar interface do zero;
- trocar React por EJS ou HTML puro;
- abandonar o design pronto;
- introduzir redesign completo sem necessidade;
- criar páginas novas em vez de reaproveitar as atuais.

### 11. Plano de implementação por prioridade
- Monte uma sequência prática de execução.
- Priorize integração funcional, cumprimento dos requisitos e preservação do design.
- Pense em viabilidade para equipe pequena e prazo curto.

### 12. README e entrega
- Estruture README profissional baseado no sistema real.
- Mostre como apresentar o projeto como produto final, e não como protótipo desconectado.

### 13. Post de LinkedIn
- Gere um texto profissional e convincente.

## Formato obrigatório da resposta

Sua resposta deve seguir estas regras:
- Seja técnica e direta.
- Use subtítulos claros.
- Sempre considerar o front-end atual como ativo valioso a ser preservado.
- Qualquer proposta de alteração visual deve ser mínima, justificada e incremental.
- Antes de qualquer sugestão estrutural na UI, audite o que já existe.
- Se não houver contexto suficiente sobre as telas atuais, peça primeiro o inventário da interface existente.

## Instrução final e prioritária

Entregue uma proposta técnica completa para **evoluir o projeto existente**, conectando front-end React, API Node.js/Express, MySQL, autenticação, segurança, documentação e deploy **sem recriar a interface e sem apagar o design já feito pela equipe**.

O front-end atual deve ser tratado como patrimônio do projeto. Toda solução deve respeitar isso.
