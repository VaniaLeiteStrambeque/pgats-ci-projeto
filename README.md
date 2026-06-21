# Trabalho Final - Pipeline CI/CD com JavaScript

## Objetivo
Desenvolvimento de uma pipeline de Integração Contínua (CI) com GitHub Actions, aplicando testes automatizados em um projeto JavaScript.

## Conceitos e Ferramentas Utilizados
* **Integração Contínua (CI):** Automação que permite testar o código a cada nova alteração no repositório.
* **GitHub Actions:** Serviço de CI/CD que orquestra os fluxos de trabalho (workflows).
* **Node.js & Jest:** Ambiente de execução e framework de testes escolhidos para garantir a qualidade das validações do código.
* **Jest HTML Reporter:** Biblioteca utilizada para formatar os resultados dos testes em um relatório visual.
* **Artifacts:** Recurso do GitHub para armazenar e disponibilizar para download os arquivos gerados (como nosso relatório de testes).

## Formas de Execução (Triggers)
1. **Push:** Disparada automaticamente ao enviar código para a branch principal.
2. **Manual:** Configurada via `workflow_dispatch` na aba Actions.
3. **Agendada (Schedule):** Expressão Cron configurada para execução recorrente de segunda a sexta.

## Evidência e Relatório
Para acessar o relatório final de execução, vá até a aba **Actions** no GitHub, selecione a última execução com sucesso e faça o download do artefato `Relatorio-Jest-HTML` no final da página.