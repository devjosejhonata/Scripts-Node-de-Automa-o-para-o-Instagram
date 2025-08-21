# 🚀 Automação Instagram com Node.js + Puppeteer

Este repositório contém **dois scripts automatizados em Node.js** utilizando [Puppeteer](https://pptr.dev/).  
Eles permitem gerenciar seu perfil no Instagram de forma segura, sem precisar instalar aplicativos de terceiros que podem causar **bloqueios na conta**.

## 📂 Scripts incluídos
1. **Remover seguidores que não me seguem de volta**  
   - Faz login no Instagram com usuário e senha.  
   - Acessa a lista de perfis fornecida no script.  
   - Para cada perfil, clica no botão de **"Seguindo"** , depopis clica no botão **"Deixar de seguir"**.  
   - Salva uma captura de tela (`.png`) em caso de erro.  

2. **Remover solicitações de seguir pendentes**  
   - Faz login no Instagram com usuário e senha.  
   - Acessa a lista de perfis com solicitações pendentes (informada no script).  
   - Cancela cada solicitação clicando em **"Solicitado" depois em → "Deixar de seguir"**.  
   - Salva uma captura de tela (`.png`) em caso de erro.  

---

## 🛠️ Tecnologias utilizadas
- [Node.js](https://nodejs.org/) – Ambiente de execução JavaScript.  
- [Puppeteer](https://pptr.dev/) – Biblioteca para automação de navegadores (Chrome/Chromium).  
- [Path (Node.js)](https://nodejs.org/api/path.html) – Para salvar capturas de tela de erros.  

---

## 🧩 Lógica de funcionamento
1. Inicia o navegador **não headless** (visível), em tela maximizada.  
2. Faz **login no Instagram** com usuário e senha informados no script.  
3. Percorre a lista de **URLs dos perfis** inseridos no array `urls`.  
4. Para cada perfil:
   - **Script 1 (seguidores que não seguem de volta):**  
     Clica em **"Seguindo" depois clica em → "Deixar de seguir"**.  
   - **Script 2 (solicitações pendentes):**  
     Clica em **"Solicitado" depois clica em → "Deixar de seguir"**.  
5. Aguarda alguns segundos entre as ações para evitar identificação da automação.  
6. Caso algum elemento não seja encontrado, salva uma captura de tela para análise posterior e informa também no terminal.  
7. Repete o processo para cada perfil.
8. Finaliza após processar todos os perfis da lista.  

---

## ⚙️ Como usar
- 1. Clonar o repositório
- 2. Acesse cada pasta do script, instale as dependências: npm install
- 3. Configurar credenciais e perfis, edite os arquivos .js de cada script: 

*dicione seu usuário e senha do Instagram:*
const instagramUsername = 'SEU_USUARIO';
const instagramPassword = 'SUA_SENHA';

*Adicione as URLs dos perfis a serem processados no array urls:*
const urls = [
  "https://www.instagram.com/usuario_exemplo/",
  "https://www.instagram.com/outro_usuario/"
];

- 4. Executar o script: Abra o terminal dentro da pasta do script desejado e execute:

*Exemplo 1:*
cd remover-nao-seguidores
node remover-nao-seguidores.js

*Exemplo 2:*
cd remover-solicitacoes
node remover-solicitacoes.js

- 5. Aguardar execução: O navegador abrirá automaticamente, fará login e processará cada perfil. Basta aguardar até que o terminal exiba a mensagem de finalização:

🏁 Finalizado!

# ⚠️ Avisos importantes

- Não abuse da execução em grandes listas de perfis, o Instagram pode aplicar limites temporários.
- Aguarde alguns segundos entre execuções para evitar bloqueios na conta.
- Use com responsabilidade, não me responsabilizo por qualquer excesso ou uso inadequado. 

# ✨ Autor

- Desenvolvido por [Dev José Jhoanta] 💻
- Scripts criados para automatizar processos do Instagram de forma simples e controlada.
- linkedin: https://www.linkedin.com/in/josejhonata/