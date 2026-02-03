import { StyleSheet, Image, View } from 'react-native';

export default function GridPosts() {
    return (
        <View style={styles.container}>
            <Image style={styles.image} source={{uri: 'https://image.metroimg.com/wp-content/uploads/cd17ae79-placa-inustica-roblox.jpg'}} resizeMode="cover" />
            <Image style={styles.image} source={{uri: 'https://s2-epocanegocios.glbimg.com/cxJt-I8NOg4r3wKPQoLkmkDk2mo=/0x0:1080x649/888x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_e536e40f1baf4c1a8bf1ed12d20577fd/internal_photos/bs/2026/9/p/p0RGYPTvOTPqlRAt3a3A/whatsapp-image-2026-01-14-at-09.01.52.jpeg'}} resizeMode="cover"/>
            <Image style={styles.image} source={{uri: 'https://i.metroimg.com/4H2vJYj_kBgkoQJoyXeOFRi371Vn8u1RCkOR1hr1a5Y/w:1200/q:85/f:webp/plain/https://image.metroimg.com/wp-content/uploads/843436d2-placa-protesto-roblox.jpg'}} resizeMode="cover"/>
        </View>
    );
}

const styles = StyleSheet.create({
    image: {
        width: '33.3%',
        aspectRatio: 1,
        borderWidth: 1,
        borderColor: '#0c1014'
    },
    container: {
        flexDirection: 'row',
        padding: 0,
        width: '100%',
        marginTop: 10
    }
})