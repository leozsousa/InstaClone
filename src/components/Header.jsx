import React, { useState } from 'react';
import { StyleSheet, Text, Button, View } from 'react-native';
import { Avatar, Badge } from '@rneui/themed';

export default function Header() {
    const [seguindo, setSeguindo] = useState(false)
    const [numSeguidores, setNumSeguidores] = useState(7)
    const seguirUsuario = () => {
        if (!seguindo) {
            setNumSeguidores(numSeguidores + 1)
        }
        setSeguindo(previousState => !previousState)
    };

    return (
        <View style={styles.headerWrapper}>
            <View style={styles.container}>
                {/* O segredo para a imagem redonda é a prop 'rounded' */}
                <View>
                    <Avatar
                        size={100}
                        rounded
                        source={{ uri: 'https://i.pinimg.com/280x280_RS/a2/82/28/a282286b458aef55b12b9791cc99f71f.jpg' }}
                        containerStyle={styles.avatarContainer}
                    />
                    <Badge
                        status="error"
                        containerStyle={styles.badgeStyle}
                    />
                </View>

                <View style={styles.miniContainer}>
                    <Text style={styles.mainText}>xX_JulinhaXD_Xx</Text>
                    <Text style={styles.miniText}>Julia Sousa</Text>
                    <Text style={styles.miniText}>3 Posts, {numSeguidores} Seguidores, 2 Seguindo</Text>
                </View>
            </View>
            
            <View style={styles.buttonContainer}>
                <Button 
                    title={seguindo ? "Deixar de seguir" : "Seguir"}
                    onPress={seguirUsuario}
                    color={seguindo ? "#444" : "#0095f6"}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    headerWrapper: {
        width: '100%',
        paddingVertical: 10,
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 30,
        marginBottom: 15,
    },
    avatarContainer: {
        backgroundColor: '#ccc',
    },
    miniContainer: {
        marginLeft: 20,
        flex: 1,
    },
    mainText: {
        fontWeight: 'bold',
        fontSize: 16,
        color: '#ffffff',
    },
    miniText: {
        fontSize: 12,
        color: '#b0b0b0',
    },
    badgeStyle: {
        position: 'absolute',
        bottom: 3,
        right: 3,
    },
    buttonContainer: {
        marginTop: 10,
        width: '100%',
        alignItems: 'center',
    }
})