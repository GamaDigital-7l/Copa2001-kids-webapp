import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Camera, Upload, Download, User, X } from 'lucide-react'
import CameraCapture from './components/CameraCapture.jsx'
import CarteirinhaGenerator from './components/CarteirinhaGenerator.jsx'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    nomeAtleta: '',
    dataNascimento: '',
    categoria: '',
    nomeResponsavel: '',
    telefoneResponsavel: '',
    escolinha: '',
    foto: null
  })

  const [previewFoto, setPreviewFoto] = useState(null)
  const [carteirinhaGerada, setCarteirinhaGerada] = useState(null)
  const [carteirinhaBlob, setCarteirinhaBlob] = useState(null)
  const [showCamera, setShowCamera] = useState(false)

  const categorias = [
    { value: 'sub-7', label: 'Sub-7 (até 7 anos)' },
    { value: 'sub-9', label: 'Sub-9 (8-9 anos)' },
    { value: 'sub-11', label: 'Sub-11 (10-11 anos)' },
    { value: 'sub-13', label: 'Sub-13 (12-13 anos)' },
    { value: 'sub-15', label: 'Sub-15 (14-15 anos)' },
    { value: 'sub-17', label: 'Sub-17 (16-17 anos)' },
    { value: 'adulto', label: 'Adulto (18+ anos)' }
  ]

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
      processPhoto(file)
    } else {
      alert('Por favor, selecione um arquivo de imagem válido (JPG ou PNG).')
    }
  }

  const processPhoto = (file) => {
    setFormData(prev => ({ ...prev, foto: file }))
    
    const reader = new FileReader()
    reader.onload = (e) => {
      setPreviewFoto(e.target.result)
    }
    reader.readAsDataURL(file)
  }

  const handleCameraCapture = () => {
    setShowCamera(true)
  }

  const handleCameraPhoto = (file) => {
    processPhoto(file)
    setShowCamera(false)
  }

  const removePhoto = () => {
    setFormData(prev => ({ ...prev, foto: null }))
    setPreviewFoto(null)
    // Reset file input
    const fileInput = document.getElementById('fileInput')
    if (fileInput) fileInput.value = ''
  }

  const formatTelefone = (value) => {
    const numbers = value.replace(/\D/g, '')
    if (numbers.length <= 11) {
      return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')
    }
    return value
  }

  const handleTelefoneChange = (e) => {
    const formatted = formatTelefone(e.target.value)
    handleInputChange('telefoneResponsavel', formatted)
  }

  const isFormValid = () => {
    return formData.nomeAtleta && 
           formData.dataNascimento && 
           formData.categoria && 
           formData.nomeResponsavel && 
           formData.telefoneResponsavel && 
           formData.escolinha && 
           formData.foto
  }

  const gerarCarteirinha = () => {
    if (!isFormValid()) {
      alert('Por favor, preencha todos os campos e adicione uma foto.')
      return
    }

    setCarteirinhaGerada(true)
  }

  const handleCarteirinhaGenerated = (blob) => {
    setCarteirinhaBlob(blob)
  }

  const downloadCarteirinha = () => {
    if (!carteirinhaBlob) return

    const url = URL.createObjectURL(carteirinhaBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `carteirinha-${formData.nomeAtleta || 'atleta'}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Gerador de Carteirinhas de Atletas
          </h1>
          <p className="text-gray-600">
            Crie carteirinhas profissionais para seus atletas de forma rápida e fácil
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Formulário */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Dados do Atleta
              </CardTitle>
              <CardDescription>
                Preencha todas as informações necessárias
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Nome do Atleta */}
              <div className="space-y-2">
                <Label htmlFor="nomeAtleta">Nome do Atleta *</Label>
                <Input
                  id="nomeAtleta"
                  placeholder="Digite o nome completo do atleta"
                  value={formData.nomeAtleta}
                  onChange={(e) => handleInputChange('nomeAtleta', e.target.value)}
                />
              </div>

              {/* Data de Nascimento */}
              <div className="space-y-2">
                <Label htmlFor="dataNascimento">Data de Nascimento *</Label>
                <Input
                  id="dataNascimento"
                  type="date"
                  value={formData.dataNascimento}
                  onChange={(e) => handleInputChange('dataNascimento', e.target.value)}
                />
              </div>

              {/* Categoria */}
              <div className="space-y-2">
                <Label htmlFor="categoria">Categoria *</Label>
                <Select onValueChange={(value) => handleInputChange('categoria', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    {categorias.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Nome do Responsável */}
              <div className="space-y-2">
                <Label htmlFor="nomeResponsavel">Nome Completo do Responsável *</Label>
                <Input
                  id="nomeResponsavel"
                  placeholder="Digite o nome completo do responsável"
                  value={formData.nomeResponsavel}
                  onChange={(e) => handleInputChange('nomeResponsavel', e.target.value)}
                />
              </div>

              {/* Telefone do Responsável */}
              <div className="space-y-2">
                <Label htmlFor="telefoneResponsavel">Telefone de Contato do Responsável *</Label>
                <Input
                  id="telefoneResponsavel"
                  placeholder="(11) 99999-9999"
                  value={formData.telefoneResponsavel}
                  onChange={handleTelefoneChange}
                  maxLength={15}
                />
              </div>

              {/* Escolinha */}
              <div className="space-y-2">
                <Label htmlFor="escolinha">Escolinha *</Label>
                <Input
                  id="escolinha"
                  placeholder="Nome da escolinha ou clube"
                  value={formData.escolinha}
                  onChange={(e) => handleInputChange('escolinha', e.target.value)}
                />
              </div>

              {/* Upload de Foto */}
              <div className="space-y-4">
                <Label>Foto do Atleta *</Label>
                
                {!previewFoto ? (
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      className="flex-1"
                      onClick={() => document.getElementById('fileInput').click()}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Escolher Arquivo
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleCameraCapture}
                    >
                      <Camera className="h-4 w-4 mr-2" />
                      Câmera
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="relative inline-block">
                      <img
                        src={previewFoto}
                        alt="Preview da foto"
                        className="w-32 h-40 object-cover rounded-lg border-2 border-gray-200"
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0"
                        onClick={removePhoto}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => document.getElementById('fileInput').click()}
                      >
                        <Upload className="h-3 w-3 mr-1" />
                        Trocar Arquivo
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleCameraCapture}
                      >
                        <Camera className="h-3 w-3 mr-1" />
                        Nova Foto
                      </Button>
                    </div>
                  </div>
                )}
                
                <input
                  id="fileInput"
                  type="file"
                  accept="image/jpeg,image/png"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>

              {/* Botão Gerar */}
              <Button
                onClick={gerarCarteirinha}
                className="w-full bg-blue-600 hover:bg-blue-700"
                disabled={!isFormValid()}
              >
                Gerar Carteirinha
              </Button>
            </CardContent>
          </Card>

          {/* Preview da Carteirinha */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Preview da Carteirinha</CardTitle>
              <CardDescription>
                Visualize como ficará a carteirinha gerada
              </CardDescription>
            </CardHeader>
            <CardContent>
              {carteirinhaGerada ? (
                <div className="space-y-4">
                  <CarteirinhaGenerator
                    formData={formData}
                    previewFoto={previewFoto}
                    onGenerated={handleCarteirinhaGenerated}
                  />
                  <Button 
                    className="w-full" 
                    variant="outline"
                    onClick={downloadCarteirinha}
                    disabled={!carteirinhaBlob}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Baixar Carteirinha
                  </Button>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <User className="h-16 w-16 mx-auto mb-4 opacity-30" />
                  <p>Preencha o formulário para gerar a carteirinha</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Modal de Captura de Câmera */}
      <CameraCapture
        isOpen={showCamera}
        onClose={() => setShowCamera(false)}
        onCapture={handleCameraPhoto}
      />
    </div>
  )
}

export default App

