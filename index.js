const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader'); // <-- Precisamos desse cara!

// 1. Carrega o arquivo .proto configurando as opções de compatibilidade
const packageDefinition = protoLoader.loadSync('notes.proto', {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true
});

// 2. Carrega a definição do pacote no gRPC
const notesProto = grpc.loadPackageDefinition(packageDefinition);

// Seus dados mockados
const notes = [
    { id: '1', title: 'Note 1', content: 'Content 1' },
    { id: '2', title: 'Note 2', content: 'Content 2' }
];

const server = new grpc.Server();

// 3. Adiciona o serviço (O caminho correto agora é direto no notesProto)
server.addService(notesProto.NoteService.service, {
    list: (__, callback) => {
        // AJUSTE AQUI: O seu .proto espera um objeto NoteList que contém uma propriedade chamada "notes"
        callback(null, { notes: notes });
    },
});

// 4. No @grpc/grpc-js atual, o bind mudou para 'bindAsync'
server.bindAsync('127.0.0.1:50051', grpc.ServerCredentials.createInsecure(), (error, port) => {
    if (error) {
        console.error(`Erro ao iniciar o servidor: ${error.message}`);
        return;
    }
    console.log(`Server running at http://127.0.0.1:${port}`);
    // O server.start() não é mais necessário nas versões recentes, o bindAsync já inicia!
});