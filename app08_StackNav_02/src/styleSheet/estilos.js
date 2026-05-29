import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({

    fundo: {
        flex: 1,
        backgroundColor: '#f3e8ff',
    },

    cabecalho: {
        alignItems: 'center',
        padding: 20,
    },

    titulo: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#4a0080',
    },

    imagem: {
        width: 150,
        height: 150,
        resizeMode: 'contain',
        marginVertical: 15,
    },

    botao: {
        backgroundColor: '#7b2fbe',
        padding: 14,
        marginVertical: 8,
        borderRadius: 15,
        width: 220,
        alignItems: 'center',
        alignSelf: 'center',
    },

    botaoTexto: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },

    itemLista: {
        backgroundColor: '#e9d5ff',
        padding: 15,
        margin: 10,
        borderRadius: 10,
    },

    textoItem: {
        fontSize: 18,
        color: '#4a0080',
    },

    switchArea: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        margin: 20,
        alignItems: 'center',
    },

    picker: {
        margin: 20,
        backgroundColor: '#e9d5ff',
    },

    imagemLista: {
        width: 180,
        height: 180,
        resizeMode: 'contain',
        alignSelf: 'center',
        marginBottom: 10,
    },

});
