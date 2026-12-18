# 🌌 Cosmos Explorer

> Um sistema web interativo de exploração espacial 3D para estudantes — descubra planetas, estrelas, sistemas e galáxias em uma jornada imersiva pelo universo.

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-blue)
![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-green)
![Three.js](https://img.shields.io/badge/Three.js-r128-black?logo=three.js)
![Testes](https://img.shields.io/badge/testes-node--test-green)
![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

---

## 📖 Sobre o Projeto

O **Cosmos Explorer** é uma aplicação web educacional que simula um sistema de exploração espacial. Os estudantes podem navegar por um ambiente 3D interativo, explorar o **Grupo Local**, visitar galáxias, mergulhar em sistemas estelares e aprender sobre cada corpo celeste através de dados científicos reais e curiosidades fascinantes.

O projeto foi projetado desde o início com uma **arquitetura orientada a dados (*data-driven*)** e preparado para **expansão contínua** — novas galáxias, sistemas e corpos celestes podem ser adicionados sem modificar o motor 3D.

---

## ✨ Funcionalidades

### 🌠 Exploração 3D Interativa
- **Navegação em três níveis**: Grupo Local → Galáxia → Sistema Estelar → Corpo Celeste
- **Câmera orbital** com controles intuitivos (arrastar para orbitar, scroll para zoom)
- **Voo suave da câmera** ao selecionar objetos
- **Picking por raycasting** — clique em qualquer corpo celeste ou galáxia para selecioná-lo
- **Breadcrumb dinâmico** mostrando o caminho de navegação

### 🪐 Conteúdo Científico Rico
- **Galáxias**: Via Láctea, Andrômeda (M31), Triangulum (M33)
- **Sistema Solar completo**: Sol, 8 planetas, luas (Lua, Fobos, Deimos, Io, Europa, Ganimedes, Calisto, Titã, Encélado)
- **Sistema Alpha Centauri**: Próxima Centauri e seus exoplanetas
- **Dados detalhados** para cada corpo: descrição, estatísticas, curiosidades

### 🎨 Visual Procedural
- **Texturas geradas por código** (canvas 2D → CanvasTexture) para cada tipo de astro: `sun`, `rocky`, `earth`, `gas`, `ice`
- **Anéis planetários** (Saturno)
- **Atmosferas com brilho suave**
- **Campo de estrelas** com 4.000 pontos coloridos
- **Galáxias espirais barradas** procedurais com 4 braços

### 🎯 Gamificação
- **Desafio Cósmico**: quiz interativo com feedback educativo em cada resposta

### 📱 Responsivo
- Layout adaptável para desktop e dispositivos móveis

---

## 🚀 Como Executar

O projeto é **100% estático** — não requer build, dependências ou servidor.

### Método 1: Abrir diretamente
```bash
# Clone o repositório
git clone https://github.com/eu-waliston/Explorando_o_Cosmos.git
cd Explorando_o_Cosmos

# Abra o arquivo index.html no navegador
```

### Método 2: Servidor local (recomendado)
```bash
# Com Python
python -m http.server 8000

# Ou com Node.js (npx)
npx serve
```
Acesse `http://localhost:8000`.

> ⚠️ **Nota:** O projeto carrega o Three.js via CDN (`cdn.jsdelivr.net`), portanto é necessário **conexão com a internet** na primeira execução.

---

## 🗂️ Estrutura do Projeto

```
Explorando_o_Cosmos/
├── index.html
├── css/style.css
├── js/script.js                 # Motor e integração principal
├── js/modules/
│   ├── astronomy-data.js        # Catálogo astronômico expandido
│   ├── camera-manager.js
│   ├── resource-manager.js
│   ├── education.js
│   ├── accessibility.js
│   └── app-enhancements.js
├── tests/smoke.test.js
└── .github/workflows/ci.yml
```

A aplicação mantém execução estática, mas organiza os recursos evolutivos em módulos independentes para facilitar manutenção e expansão.

### Organização interna do código

| Seção | Descrição |
| :--- | :--- |
| `GALAXIES` | Banco de dados de galáxias |
| `SYSTEMS` | Banco de dados de sistemas estelares |
| `BODIES` | Banco de dados de corpos celestes (estrelas, planetas, luas, exoplanetas) |
| Texturas procedurais | Funções `getTexture()` e `getGlowTexture()` |
| `CosmosEngine` | Motor 3D (Three.js): cena, câmera, controles, loops de animação |
| Interface | Navegação, painel de informações, breadcrumb, quiz |
| `QUIZ` | Banco de perguntas do Desafio Cósmico |

---

## 🧩 Como Expandir o Universo

A grande vantagem do **Cosmos Explorer** é que sua arquitetura permite **adicionar conteúdo sem tocar no motor 3D**. Tudo é orientado a dados.

### ➕ Adicionar uma nova galáxia

Basta inserir um objeto no dicionário `GALAXIES`:

```javascript
'nova-galaxia': {
  id: 'nova-galaxia',
  name: 'Nome da Galáxia',
  type: 'Galáxia Espiral / Anã Irregular / Esferoidal...',
  color: 0x99ccff,              // Cor dos pontos na renderização
  position: [x, y, z],          // Posição no espaço 3D (relativa ao Grupo Local)
  scale: 1.0,                   // Escala visual
  stats: {
    'Diâmetro': '...',
    'Distância da Terra': '...',
    'Idade': '...'
  },
  description: 'Texto descritivo...',
  facts: [
    'Curiosidade 1',
    'Curiosidade 2'
  ],
  systems: []                   // IDs de sistemas estelares (opcional)
}
```

A galáxia aparecerá **automaticamente** na barra lateral da tela "Grupo Local".

### ➕ Adicionar um novo sistema estelar

```javascript
'nova-sistema': {
  id: 'nova-sistema',
  galaxyId: 'milky-way',
  name: 'Sistema Estelar X',
  starId: 'estrela-x',          // ID de um corpo em BODIES
  description: '...',
  bodies: ['estrela-x', 'planeta-y', 'planeta-z']
}
```

Depois, adicione `'nova-sistema'` ao array `systems` da galáxia correspondente.

### ➕ Adicionar um novo corpo celeste

```javascript
'planeta-y': {
  id: 'planeta-y',
  name: 'Planeta Y',
  type: 'Planeta Rochoso',
  radius: 1.2,                  // Raio visual
  distance: 20,                 // Distância orbital
  period: 0.4,                  // Velocidade orbital relativa
  tilt: 23,                     // Inclinação axial (graus)
  color: 0x8866ff,
  texture: 'rocky',             // 'sun' | 'rocky' | 'earth' | 'gas' | 'ice'
  atmosphere: 0x66aaff,         // Opcional — cor da atmosfera
  rings: true,                  // Opcional — anéis (ex.: Saturno)
  emissive: 0xffaa00,           // Opcional — brilho (estrelas)
  moons: [                      // Opcional — luas
    { name:'Lua Y1', radius:0.2, distance:2.0, period:1.2, color:0xaaaaaa }
  ],
  stats: { 'Diâmetro': '...', 'Ano': '...' },
  description: '...',
  facts: ['...', '...']
}
```

---

## 🧭 Recursos da evolução 2.0

- Picking de galáxias, sistemas, planetas e luas.
- Câmera e recursos WebGL com limites de pixel ratio e descarte no encerramento da página.
- Catálogo ampliado com Nuvens de Magalhães, galáxias anãs, Sirius, TRAPPIST-1, Sagitário A* e nebulosas.
- Tour guiado, narração por síntese de voz, comparador de raios visuais e linha do tempo cosmológica.
- Navegação por teclado, foco visível, rótulos acessíveis, opção de movimento reduzido e layout móvel aprimorado.
- Alternância de idioma para os principais controles da interface (PT-BR/EN).
- Modo de realidade virtual WebXR opcional em navegadores e dispositivos compatíveis.
- Progresso educacional local: objetos visitados, tours concluídos, quizzes e conquistas, sem conta ou envio de dados pessoais.
- Consulta sob demanda ao NASA Exoplanet Archive e busca de imagens no NASA Image and Video Library.
- Perfil de qualidade dos dados com fontes específicas, parâmetros físicos de TRAPPIST-1 e marcação explícita de objetos controversos.

> Nota científica: tamanhos e posições no espaço 3D são representações didáticas, não modelos em escala. As fontes individuais disponíveis acompanham os objetos que possuem referências específicas.

## 🗺️ Roadmap

### ✅ Já implementado
- [x] Motor 3D com Three.js
- [x] Navegação em três níveis (Grupo Local → Galáxia → Sistema)
- [x] Texturas procedurais (5 tipos)
- [x] Sistema Solar completo com luas
- [x] Sistema Alpha Centauri
- [x] Painel de informações com dados científicos
- [x] Quiz "Desafio Cósmico"
- [x] Câmera com voo suave
- [x] Design responsivo

### ✅ Entregas desta evolução
- [x] Estabilização do ciclo de renderização e do descarte de recursos.
- [x] Compatibilidade do loop de renderização com WebXR.
- [x] Catálogo com proveniência científica, ressalvas e classificação de incerteza.
- [x] Tour, comparador, linha do tempo, quiz e progresso local do estudante.
- [x] Integração sob demanda com NASA Exoplanet Archive e NASA Image and Video Library.
- [x] Perfil adaptativo de pixel ratio, pausa de renderização em abas ocultas e métricas WebGL.
- [ ] Testes manuais em Chrome, Firefox e Safari e validação em dispositivos com headset WebXR.

> O progresso é armazenado no navegador atual e não sincroniza entre dispositivos. As consultas científicas dependem de conexão e disponibilidade dos serviços externos.

---

## 🛠️ Tecnologias

| Tecnologia | Uso |
| :--- | :--- |
| **HTML5** | Estrutura e canvas |
| **CSS3** | Estilização, glassmorphism, animações |
| **JavaScript (ES6+)** | Lógica da aplicação e motor |
| **Three.js r128** | Renderização 3D |
| **OrbitControls** | Controle de câmera orbital |
| **Canvas 2D API** | Geração de texturas procedurais |

Three.js continua carregado via CDN. Os módulos do projeto não exigem build. Para executar a suíte completa: `node --test tests/*.test.js`. O CI também verifica a sintaxe de todos os arquivos JavaScript.

---

## 🎓 Contexto Educacional

Este projeto foi idealizado para uso em:

- 🏫 **Salas de aula de Ciências** (Ensino Fundamental II e Médio)
- 🔭 **Clubes de Astronomia**
- 👩‍🏫 **Oficinas de programação criativa**
- 🧑‍🎓 **Projetos de iniciação científica**

### Sugestões pedagógicas
1. **Exploração guiada**: peça aos alunos que encontrem o planeta com mais luas ou a estrela mais próxima do Sol.
2. **Desafio Cósmico**: use o quiz como avaliação diagnóstica.
3. **Expansão colaborativa**: cada aluno adiciona uma galáxia anã ao banco de dados, exercitando pesquisa e programação.
4. **Comparação de dados**: peça que comparem diâmetros, distâncias e temperaturas usando o painel de informações.

---

## 🤝 Contribuindo

Contribuições são muito bem-vindas! Para contribuir:

1. Faça um **fork** do projeto
2. Crie uma **branch** para sua feature (`git checkout -b feature/nova-galaxia`)
3. **Commit** suas mudanças (`git commit -m 'feat: adiciona Nuvem de Magalhães'`)
4. Faça **push** (`git push origin feature/nova-galaxia`)
5. Abra um **Pull Request**

### Diretrizes
- Siga o padrão de dados existente para novos objetos
- Mantenha os dados científicos corretos e cite fontes quando aplicável
- Preserve a arquitetura *data-driven* — não adicione lógica específica ao motor 3D
- Use português nos comentários e dados (o projeto é PT-BR)
- Teste em Chrome, Firefox e Safari antes de enviar

### Ideias para contribuir
- 🌌 Novas galáxias e sistemas estelares
- 📚 Correções ou ampliações de dados científicos
- 🎨 Novos tipos de textura procedural
- 🧪 Novas perguntas para o quiz
- 🌍 Traduções
- ♿ Melhorias de acessibilidade

---

## 🔌 Integrações científicas
- **NASA Exoplanet Archive (TAP):** consulta pública de parâmetros dos sete planetas de TRAPPIST-1.
- **NASA Image and Video Library:** pesquisa de imagens por termo, com links para os registros originais.
- As integrações são acionadas pelo usuário, não exigem chave embutida e exibem mensagens quando a API está indisponível.

## 🥽 Realidade virtual e desempenho
- O botão WebXR aparece como disponível ou indisponível conforme o suporte do navegador/dispositivo.
- Para experiências imersivas, use navegador compatível com WebXR e headset configurado.
- O renderer usa `setAnimationLoop`, pixel ratio adaptativo e evita atualizar a cena quando a aba está oculta.

## 📚 Referências Científicas

Os dados utilizados foram baseados em fontes como:

- **NASA** — [Solar System Exploration](https://solarsystem.nasa.gov/)
- **ESA** — [European Space Agency](https://www.esa.int/)
- **IAU** — International Astronomical Union
- **NASA Exoplanet Archive** — parâmetros publicados de exoplanetas
- **NASA Hubble / NASA Science** — fichas de galáxias e objetos
- **Wikipedia** — usada apenas como referência secundária quando aplicável

> ⚠️ Alguns valores (diâmetros, distâncias, temperaturas) foram arredondados para fins didáticos. Para trabalhos científicos, consulte as fontes primárias.

---

## 📄 Licença

Distribuído sob a licença **MIT**. Veja `LICENSE` para mais informações.

```
MIT License

Copyright (c) 2025 Cosmos Explorer

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

## 👨‍🚀 Autor

**Waliston Eurípedes**
- GitHub: [@eu-waliston](https://github.com/eu-waliston)

---

## 🌟 Agradecimentos

- A todos os **educadores** que inspiram curiosidade científica
- À **NASA, ESA e IAU** pelos dados públicos
- À comunidade **Three.js** pela excelente documentação
- Aos **estudantes** que vão explorar este universo

---

<div align="center">

**🌌 Feito com curiosidade e código para mentes curiosas 🌌**

*"O universo é uma vastidão que só começa a ser compreendida quando nos atrevemos a explorá-lo."*

⭐ Se este projeto te ajudou, deixe uma estrela!

</div>
