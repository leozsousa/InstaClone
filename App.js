import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, ScrollView } from 'react-native';
import Header from './src/components/Header';
import GridPosts from './src/components/GridPosts';

export default function App() {
  return (
    <View style={styles.container}>
      <ScrollView>
        <StatusBar style="light" />
        <Header/>
        <GridPosts/>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0c1014',
    paddingTop: 50, 
    paddingHorizontal: 0
  },
});
