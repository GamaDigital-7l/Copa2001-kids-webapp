# Especificações - Gerador de Carteirinhas de Atletas

## Visão Geral
Aplicativo web responsivo para gerar carteirinhas de atletas automaticamente, com formulário intuitivo e funcionalidade de captura/upload de fotos.

## Campos do Formulário
1. **Nome do Atleta** (obrigatório)
   - Campo de texto
   - Validação: mínimo 2 caracteres

2. **Data de Nascimento** (obrigatório)
   - Campo de data
   - Validação: data válida, não futura

3. **Categoria** (obrigatório)
   - Select/dropdown com opções:
     - Sub-7 (até 7 anos)
     - Sub-9 (8-9 anos)
     - Sub-11 (10-11 anos)
     - Sub-13 (12-13 anos)
     - Sub-15 (14-15 anos)
     - Sub-17 (16-17 anos)
     - Adulto (18+ anos)

4. **Nome Completo do Responsável** (obrigatório)
   - Campo de texto
   - Validação: mínimo 5 caracteres

5. **Telefone de Contato do Responsável** (obrigatório)
   - Campo de telefone com máscara
   - Formato: (XX) XXXXX-XXXX

6. **Escolinha** (obrigatório)
   - Campo de texto ou select com opções pré-definidas

7. **Foto do Atleta** (obrigatório)
   - Upload de arquivo (JPG, PNG)
   - Captura via câmera (dispositivos móveis)
   - Preview da imagem selecionada
   - Redimensionamento automático

## Funcionalidades da Foto
- **Upload de arquivo**: Botão para selecionar arquivo do dispositivo
- **Captura via câmera**: Botão para abrir câmera e tirar foto
- **Preview**: Mostrar imagem selecionada antes da geração
- **Validação**: Verificar formato e tamanho da imagem
- **Redimensionamento**: Ajustar automaticamente para o tamanho da carteirinha

## Design da Carteirinha
### Layout:
- **Cabeçalho**: Logo/nome da escolinha
- **Foto**: Lado esquerdo, formato 3x4
- **Dados do Atleta**:
  - Nome (destaque)
  - Data de nascimento
  - Categoria
  - Escolinha
- **Dados do Responsável**:
  - Nome completo
  - Telefone
- **Rodapé**: Data de emissão, número da carteirinha

### Estilo:
- Cores: Azul e branco (tema esportivo)
- Tipografia: Sans-serif, legível
- Tamanho: Formato cartão de crédito (85.60 × 53.98 mm)

## Interface do Usuário
### Estrutura:
1. **Cabeçalho**: Título do aplicativo
2. **Formulário**: Campos organizados em seções
3. **Área de Foto**: Upload/captura com preview
4. **Botão Gerar**: Ação principal
5. **Preview da Carteirinha**: Resultado gerado
6. **Botão Download**: Baixar em PNG/PDF

### Responsividade:
- Desktop: Layout em duas colunas (formulário + preview)
- Mobile: Layout em coluna única, otimizado para touch
- Tablet: Layout adaptativo

## Tecnologias
- **Frontend**: React.js
- **Estilização**: CSS3 com Flexbox/Grid
- **Captura de Foto**: getUserMedia API
- **Geração de Imagem**: Canvas API
- **Download**: File API

## Validações
- Todos os campos obrigatórios preenchidos
- Formato de data válido
- Telefone no formato correto
- Foto selecionada e válida
- Feedback visual para erros

## Experiência do Usuário
- Interface intuitiva e limpa
- Feedback visual em tempo real
- Animações suaves
- Mensagens de erro claras
- Preview instantâneo da carteirinha

