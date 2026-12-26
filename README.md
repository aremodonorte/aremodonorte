# Website Oficial — ARN (Associação de Remo do Norte)

Website institucional da **Associação de Remo do Norte (ARN)**, desenvolvido numa arquitetura modular e leve (**HTML, CSS, JavaScript e JSON**) alinhada com o *Manual de Normas Gráficas e Identidade Visual ARN 2026*.

Todos os conteúdos dinâmicos — **Notícias**, **Calendário de Regatas**, **Documentos Oficiais (Google Drive)** e **Clubes Filiados** — são atualizados através da edição de ficheiros `.json` na pasta `data/`, sem necessidade de alterar código HTML.

---

## 📁 Estrutura de Ficheiros

```text
/
├── index.html              # Página inicial (destaques e notícias)
├── institucional.html      # História institucional, pilares e visão
├── clubes.html             # Lista dinâmica de clubes filiados
├── calendario.html         # Calendário de competições regionais (com filtros)
├── transparencia.html      # Repositório de documentos oficiais (Google Drive)
├── contactos.html          # Dados institucionais, redes sociais e formulário
├── README.md               # Este guia de manutenção
├── css/
│   └── styles.css          # Estilos oficiais (Azul/Verde ARN e tipografia Orkney)
├── js/
│   ├── main.js             # Menu mobile, carregamento de notícias e clubes
│   └── drive-docs.js       # Carregamento e filtros dos documentos oficiais
├── img/                    # Logótipos oficiais ARN, Roseta e emblemas dos clubes
└── data/
    ├── noticias.json       # ✏️ Editar aqui as notícias da página inicial
    ├── calendario.json     # ✏️ Editar aqui as provas do calendário
    ├── documentos.json     # ✏️ Editar aqui os links do Google Drive
    └── clubes.json         # ✏️ Editar aqui os dados/links dos clubes filiados
```

---

## 🌐 1. Publicação e Gestão no GitHub Pages

### Primeira publicação
1. Criar uma conta ou organização no [GitHub](https://github.com) (ex.: `aremodonorte`).
2. Criar um repositório público com o nome exato `<nome-da-conta>.github.io`.
3. Carregar todos os ficheiros e pastas do site para a **raiz** do repositório (`index.html` tem de ficar na pasta principal).
4. Ir a **Settings → Pages** e definir:
   * **Source:** `Deploy from a branch`
   * **Branch:** `main` / `/ (root)`
5. Clicar em **Save**. Em 1 a 2 minutos o site fica disponível em `https://<nome-da-conta>.github.io`.

### Dar acesso a colegas para atualizarem o site
1. No repositório, aceder a **Settings → Collaborators → Add people**.
2. Introduzir o nome de utilizador ou email de GitHub de cada colega.
3. Assim que aceitarem o convite, podem editar qualquer ficheiro `.json` diretamente no navegador.

### Ativação do formulário de contacto (FormSubmit)
O formulário em `contactos.html` envia mensagens diretamente para `aremodonorte@gmail.com` através do **FormSubmit**:
1. Assim que o site estiver online, abrir `contactos.html` e enviar uma mensagem de teste.
2. Abrir a caixa de entrada de `aremodonorte@gmail.com` e clicar em **Activate Form** no email recebido do FormSubmit (processo feito apenas uma vez).

---

## ✏️ 2. Como Atualizar Conteúdos (Passo a Passo no GitHub)

Para atualizar qualquer secção do site **não é necessário instalar programas**:
1. Abrir o repositório no GitHub e entrar na pasta **`data/`**.
2. Clicar no ficheiro pretendido (`noticias.json`, `calendario.json` ou `documentos.json`).
3. Clicar no ícone do **lápis (Edit this file)** no canto superior direito.
4. Fazer a alteração seguindo os modelos abaixo.
5. Clicar em **Commit changes**, escrever uma nota curta (ex.: *"Adicionada notícia da Regata de Natal"*) e confirmar.
6. Aguardar ~1 minuto e atualizar a página do site no navegador (`Ctrl + F5` ou `Cmd + Shift + R`).

---

## 📰 3. Atualizar Notícias (`data/noticias.json`)

As notícias aparecem na página inicial (`index.html`) pela ordem em que estão no ficheiro (coloca as **mais recentes no topo**).

* O campo `"link"` é **opcional**. Se colocares um endereço (ex.: notícia de jornal, publicação de Facebook/Instagram ou site da FPR), aparece automaticamente o botão **Ver publicação original ↗**. Se ficar vazio (`""`), o botão não é mostrado.

### Exemplo de bloco para copiar e colar:
```json
  {
    "id": "not-04",
    "data": "Março 2027",
    "categoria": "Competição",
    "titulo": "Título curto da notícia",
    "resumo": "Breve resumo da notícia com 1 a 2 frases.",
    "link": "https://exemplo.pt/link-da-publicacao"
  },
```
*(Nota: se for o último item da lista, não coloques vírgula `,` depois da chaveta de fecho `}`.)*

---

## 📅 4. Atualizar o Calendário (`data/calendario.json`)

Os eventos são carregados na tabela de `calendario.html` dentro da lista `"eventos"`.

### Regras para os filtros funcionarem corretamente
Os botões de filtro na página procuram texto dentro do campo `"eixo"`. Usa preferencialmente um destes valores:
* `"Remo Jovem"` (ou `"Remo Jovem / Pista"`)
* `"Remo de Mar"`
* `"Fundo"`
* `"Absolutos"`

### Exemplo de evento para adicionar ou editar:
```json
    {
      "mes": "Mai",
      "eixo": "Remo de Mar",
      "escaloes": "Sub-17 a Sén./Vet.",
      "evento": "Apuramento Jogos Náuticos 2027 - 1.ª Etapa",
      "data": "8-9 mai",
      "local": "Caminha / Moledo. Nota de articulação ou local definitivo."
    },
```

Para alterar apenas um local que estava *"Local a definir"*, basta substituir o texto dentro das aspas do campo `"local"` e fazer **Commit changes**.

---

## 📄 5. Atualizar Documentos Oficiais (`data/documentos.json`)

A página `transparencia.html` lista os documentos oficiais alojados no **Google Drive** da ARN.

### Passo 1 — Obter o link público no Google Drive
1. Carregar o PDF para a pasta da ARN no Google Drive.
2. Clicar com o botão direito no ficheiro → **Partilhar** → **Partilhar**.
3. Em *Acesso geral*, alterar para **Qualquer pessoa com o link** (função: **Leitor**).
4. Clicar em **Copiar link**.

### Passo 2 — Adicionar ao ficheiro `data/documentos.json`
Colar um novo bloco dentro da lista `"documentos"`. Para que os botões de filtro funcionem, o campo `"categoria"` deve corresponder exatamente a uma das 4 opções:
* `"Relatórios de Contas"`
* `"Planos de Atividades"`
* `"Estatutos e Regulamentos"`
* `"Institucional"`

### Exemplo de documento:
```json
    {
      "id": "doc-2026-rc",
      "titulo": "Relatório de Contas 2026",
      "categoria": "Relatórios de Contas",
      "ano": "2026",
      "descricao": "Relatório anual de gestão e contas aprovado em Assembleia Geral.",
      "url": "https://drive.google.com/file/d/COLE_AQUI_O_LINK_DO_DRIVE/view?usp=sharing"
    },
```

---

## ⚠️ 6. Regras de Ouro ao Editar Ficheiros `.json`

Para evitar que uma página deixe de carregar os dados:
1. **Vírgulas:** cada bloco `{ ... }` deve ter uma vírgula `,` a seguir à chaveta de fecho, **exceto o último bloco da lista**.
2. **Último campo:** nunca colocar vírgula a seguir à última linha dentro de um bloco `{ ... }`.
3. **Aspas:** manter sempre aspas duplas `"` nos nomes dos campos e nos valores. Se precisares de usar aspas dentro de um texto, usa aspas simples `'` ou `« »`.
4. **Desfazer um erro:** se após uma edição a lista não aparecer no site, abre o ficheiro no GitHub, clica em **History** (canto superior direito) e consulta ou repõe a versão anterior.

---

## 🎨 Créditos

* **Identidade Visual:** Gisela Mourão — *mouraogf designs* ([Instagram @ontherow.pt](https://www.instagram.com/ontherow.pt/))
* **Desenvolvimento Web:** website development by ARN