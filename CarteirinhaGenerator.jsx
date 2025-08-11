import { useRef, useEffect } from 'react'

const CarteirinhaGenerator = ({ formData, previewFoto, onGenerated }) => {
  const canvasRef = useRef(null)

  const generateCarteirinha = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    
    // Dimensões da carteirinha (formato cartão de crédito em pixels)
    const width = 856 // 85.6mm * 10
    const height = 540 // 53.98mm * 10
    
    canvas.width = width
    canvas.height = height

    // Limpar canvas
    ctx.clearRect(0, 0, width, height)

    // Fundo gradiente azul
    const gradient = ctx.createLinearGradient(0, 0, width, height)
    gradient.addColorStop(0, '#3B82F6') // blue-500
    gradient.addColorStop(1, '#1E40AF') // blue-700
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, width, height)

    // Fundo branco para área principal
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(20, 60, width - 40, height - 80)

    // Cabeçalho azul
    ctx.fillStyle = '#1E40AF'
    ctx.fillRect(20, 60, width - 40, 80)

    // Título da escolinha
    ctx.fillStyle = '#FFFFFF'
    ctx.font = 'bold 32px Arial'
    ctx.textAlign = 'center'
    ctx.fillText(formData.escolinha || 'ESCOLINHA', width / 2, 110)

    // Linha separadora
    ctx.strokeStyle = '#E5E7EB'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(40, 160)
    ctx.lineTo(width - 40, 160)
    ctx.stroke()

    // Área da foto (lado esquerdo)
    const fotoX = 50
    const fotoY = 180
    const fotoWidth = 120
    const fotoHeight = 150

    // Moldura da foto
    ctx.strokeStyle = '#D1D5DB'
    ctx.lineWidth = 3
    ctx.strokeRect(fotoX - 3, fotoY - 3, fotoWidth + 6, fotoHeight + 6)

    // Placeholder da foto ou foto real
    if (previewFoto) {
      const img = new Image()
      img.onload = () => {
        ctx.save()
        ctx.beginPath()
        ctx.rect(fotoX, fotoY, fotoWidth, fotoHeight)
        ctx.clip()
        
        // Calcular proporções para manter aspecto
        const imgAspect = img.width / img.height
        const fotoAspect = fotoWidth / fotoHeight
        
        let drawWidth, drawHeight, drawX, drawY
        
        if (imgAspect > fotoAspect) {
          drawHeight = fotoHeight
          drawWidth = drawHeight * imgAspect
          drawX = fotoX - (drawWidth - fotoWidth) / 2
          drawY = fotoY
        } else {
          drawWidth = fotoWidth
          drawHeight = drawWidth / imgAspect
          drawX = fotoX
          drawY = fotoY - (drawHeight - fotoHeight) / 2
        }
        
        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight)
        ctx.restore()
        
        // Continuar com o resto da carteirinha após carregar a foto
        drawRestOfCard()
      }
      img.src = previewFoto
    } else {
      // Placeholder sem foto
      ctx.fillStyle = '#F3F4F6'
      ctx.fillRect(fotoX, fotoY, fotoWidth, fotoHeight)
      ctx.fillStyle = '#9CA3AF'
      ctx.font = '16px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('FOTO', fotoX + fotoWidth / 2, fotoY + fotoHeight / 2)
      
      drawRestOfCard()
    }

    function drawRestOfCard() {
      // Dados do atleta (lado direito)
      const dadosX = 200
      let currentY = 200

      // Nome do atleta (destaque)
      ctx.fillStyle = '#1F2937'
      ctx.font = 'bold 28px Arial'
      ctx.textAlign = 'left'
      ctx.fillText(formData.nomeAtleta || 'NOME DO ATLETA', dadosX, currentY)
      currentY += 45

      // Data de nascimento
      ctx.fillStyle = '#4B5563'
      ctx.font = '18px Arial'
      ctx.fillText('Nascimento:', dadosX, currentY)
      ctx.fillStyle = '#1F2937'
      ctx.font = 'bold 18px Arial'
      const dataNasc = formData.dataNascimento ? 
        new Date(formData.dataNascimento + 'T00:00:00').toLocaleDateString('pt-BR') : 
        'DD/MM/AAAA'
      ctx.fillText(dataNasc, dadosX + 100, currentY)
      currentY += 30

      // Categoria
      ctx.fillStyle = '#4B5563'
      ctx.font = '18px Arial'
      ctx.fillText('Categoria:', dadosX, currentY)
      ctx.fillStyle = '#1F2937'
      ctx.font = 'bold 18px Arial'
      const categoria = formData.categoria ? 
        formData.categoria.toUpperCase().replace('-', ' ') : 
        'CATEGORIA'
      ctx.fillText(categoria, dadosX + 90, currentY)
      currentY += 40

      // Linha separadora
      ctx.strokeStyle = '#E5E7EB'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(dadosX, currentY)
      ctx.lineTo(width - 50, currentY)
      ctx.stroke()
      currentY += 25

      // Responsável
      ctx.fillStyle = '#4B5563'
      ctx.font = '16px Arial'
      ctx.fillText('Responsável:', dadosX, currentY)
      currentY += 25
      ctx.fillStyle = '#1F2937'
      ctx.font = 'bold 16px Arial'
      ctx.fillText(formData.nomeResponsavel || 'Nome do Responsável', dadosX, currentY)
      currentY += 25

      // Telefone
      ctx.fillStyle = '#4B5563'
      ctx.font = '16px Arial'
      ctx.fillText('Telefone:', dadosX, currentY)
      ctx.fillStyle = '#1F2937'
      ctx.font = 'bold 16px Arial'
      ctx.fillText(formData.telefoneResponsavel || '(XX) XXXXX-XXXX', dadosX + 75, currentY)

      // Rodapé
      const rodapeY = height - 40
      ctx.fillStyle = '#6B7280'
      ctx.font = '14px Arial'
      ctx.textAlign = 'left'
      ctx.fillText('Emitida em: ' + new Date().toLocaleDateString('pt-BR'), 50, rodapeY)
      
      ctx.textAlign = 'right'
      const numeroCarteirinha = Math.random().toString(36).substr(2, 9).toUpperCase()
      ctx.fillText('Nº ' + numeroCarteirinha, width - 50, rodapeY)

      // Notificar que a carteirinha foi gerada
      if (onGenerated) {
        canvas.toBlob((blob) => {
          onGenerated(blob)
        }, 'image/png')
      }
    }
  }

  useEffect(() => {
    if (formData && Object.keys(formData).length > 0) {
      generateCarteirinha()
    }
  }, [formData, previewFoto])

  return (
    <canvas
      ref={canvasRef}
      className="w-full max-w-md border-2 border-gray-200 rounded-lg shadow-md"
      style={{ aspectRatio: '856/540' }}
    />
  )
}

export default CarteirinhaGenerator

