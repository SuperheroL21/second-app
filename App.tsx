import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text } from 'react-native';
import { Image } from 'expo-image';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.cardContainer}> 
        
        {/* 1. MOVED TEXT CONTAINER ABOVE THE IMAGE */}
        <View style={styles.textContainer}>
          <Text style={styles.headerText}> My name is Giovanniy imaicela. and what I learned about coding today is how much the language your using matters to the code,
             because of the fact I didn't know most of the new ways we have to call things in typescpript. it took me a while to figure out how to get an image to come out for me to complete this activity. 
             But overtime I feel like after I learn what I need to specificlly ad,like the commands and such, and how to get the code to add certai things,mainly the special visuals and effects. It looks like it could end up easier than having to deal with 3 diffrent types of code.
          </Text>
        </View>

        <Image
          source={{ uri: 'https://toppng.com/uploads/preview/represented-by-nickzambuto-super-saiyan-vegeta-11562928977akmypnbcnk.png' }}
          style={styles.image}
          contentFit="cover"
          transition={500}
        />
        
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00FF00',
  },
  cardContainer: {
    width: 300,        
    borderRadius: 15,
    overflow: 'hidden', 
    margin: 10,
    backgroundColor: ' #ADD8E6', // 👈 Gives the text box a sleek black background color
  },
  /* FIXED: Removed position: 'absolute' so it stacks naturally */
  textContainer: {
    backgroundColor: '#964B00', // 👈 Matches the top banner background
    paddingVertical: 12,    // 👈 Controls the height/padding of the text section
  },
  headerText: {
    color: ' #27b5e4',
    fontSize: 20,           // 👈 Slightly larger font for a top header
    fontWeight: 'bold',
    textAlign: 'center',
  },
  image: {
    width: 300,             
    height: 300,            // 👈 Image remains a perfect square below the text
  },
});

