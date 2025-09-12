import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: 'green',
        alignItems: 'center',
        justifyContent: 'center'
    },

    Image:{
        width: 200,
        height: 180,
        marginBottom: 20,
    },

    titulo:{
        color: 'white',
        fontSize: '20px',
        fontFamily: 'Arial Narrow Bold',
        fontWeight:  '200'
    },
    ViewCabecalho: {
        backgroundColor: 'green',
        flex: 0.4,
        width: '100%',
        shadowOffset: {width:0, height: 2 },
    },

    ViewCentro:{
        flex: 3,
        alignItems:"center",
        justifyContent: "center",
        width: '100%',
        marginTop:-200
    },


    entradasDados: {
        width: '80%',
        height:40,
        color: 'white',
        borderColor: 'white',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        margin: 7,
        borderRadius: 4,
        padding: 7
    },
    
    textoBotao: {
        color: 'white',
        fontWeight: 'bold'
    },

    botao:{
        backgroundColor: "green",
        width: '80%',
        height: 30,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 4,
        marginTop: 10
    },
 
})
 
export default styles;