import mongoose from 'mongoose';

const compromissoSchema = new mongoose.Schema({
    descricao: String,
    data: String,
    hora: String,
    telefone: String,
    tipo: String,
    status: String
});

const Compromisso = mongoose.model('Compromisso', compromissoSchema);
export default Compromisso;

