const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');

const PROTO_PATH = path.resolve(__dirname, '../notes.proto');

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true
});

const notesProto = grpc.loadPackageDefinition(packageDefinition);

const client = new notesProto.NoteService(
    '127.0.0.1:50051',
    grpc.credentials.createInsecure()
);
    
module.exports = client