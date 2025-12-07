# Formulário de Cadastro

Um formulário de cadastro moderno e responsivo com validação em tempo real, desenvolvido com HTML, CSS e JavaScript puro.

## Demonstração

![Formulário de Cadastro](https://img.shields.io/badge/Status-Conclu%C3%ADdo-success)

## Funcionalidades

- Validação de campos em tempo real
- Interface responsiva e moderna
- Feedback visual de erros e sucessos
- Campos validados:
  - **Nome e Sobrenome**: Mínimo de 3 caracteres, apenas letras
  - **Data de Nascimento**: Validação de ano entre 1900 e ano atual
  - **E-mail**: Validação de formato de e-mail
  - **Senha**: Mínimo de 8 caracteres, incluindo letras maiúsculas, minúsculas, números e caracteres especiais
  - **Confirmação de Senha**: Verifica se as senhas coincidem
  - **Gênero**: Seleção obrigatória
- Botão para mostrar/ocultar senha
- Design com degradê em tons de roxo/azul
- Ícones Font Awesome

## Tecnologias Utilizadas

- **HTML5**: Estrutura do formulário
- **CSS3**: Estilização e responsividade
- **JavaScript**: Validação e interatividade
- **Font Awesome**: Ícones
- **Google Fonts**: Fonte Poppins

## Estrutura do Projeto

```
formulario_cadastro/
├── index.html
├── src/
│   ├── styles/
│   │   └── style.css
│   └── js/
│       └── script.js
├── .gitignore
└── README.md
```

## Como Usar

1. Clone o repositório:
```bash
git clone https://github.com/wsmoreira/formulario-cadastro.git
```

2. Navegue até o diretório:
```bash
cd formulario-cadastro
```

3. Abra o arquivo `index.html` em seu navegador

Ou acesse diretamente via GitHub Pages (se configurado):
```
https://wsmoreira.github.io/formulario-cadastro/
```

## Validações Implementadas

### Nome e Sobrenome
- Campo obrigatório
- Mínimo de 3 caracteres
- Apenas letras (incluindo acentuação)

### Data de Nascimento
- Campo obrigatório
- Ano entre 1900 e o ano atual

### E-mail
- Campo obrigatório
- Formato válido de e-mail

### Senha
- Campo obrigatório
- Mínimo de 8 caracteres
- Pelo menos uma letra maiúscula
- Pelo menos uma letra minúscula
- Pelo menos um número
- Pelo menos um caractere especial (@$!%*?&)

### Confirmação de Senha
- Deve corresponder à senha digitada

### Gênero
- Seleção obrigatória

## Recursos Visuais

- Design responsivo para dispositivos móveis
- Feedback visual com bordas coloridas (verde para válido, vermelho para inválido)
- Mensagens de erro específicas para cada campo
- Animações suaves nos botões e campos
- Sombras e efeitos de profundidade

## Responsividade

O formulário é totalmente responsivo e se adapta a diferentes tamanhos de tela:
- Desktop: Layout em grid com duas colunas
- Mobile (< 500px): Layout em coluna única

## Melhorias Futuras

- [ ] Integração com backend
- [ ] Salvar dados em banco de dados
- [ ] Adicionar autenticação de usuário
- [ ] Implementar recuperação de senha
- [ ] Adicionar captcha
- [ ] Suporte a múltiplos idiomas

## Autor

**Wellington Moreira** - [@wsmoreira](https://github.com/wsmoreira)

## Licença

Este projeto está sob a licença MIT. Sinta-se livre para usar e modificar conforme necessário.

---

Desenvolvido com dedicação por [Wellington Moreira](https://github.com/wsmoreira)
