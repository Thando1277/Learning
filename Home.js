import { React } from 'react'
import { View, Text, TouchableOpacity } from 'react-native'

export default function Home({ navigation }) {
    return(
        <View>
            <Text>Home</Text>
            <TouchableOpacity style={{backgroundColor: 'blue', width: 150, borderRadius: 10, padding: 5}}onPress={() => navigation.navigate('Settings')}>
                <Text>Go to settings</Text>
            </TouchableOpacity>
        </View>
    )
}