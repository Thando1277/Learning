import { React } from 'react'
import { View, Text, TouchableOpacity } from 'react-native'

export default function Settings({ navigation }){
    return(
        <View>
            <Text>Settings</Text>
            <TouchableOpacity style={{backgroundColor: 'blue', width: 150, borderRadius: 10, padding: 5}}onPress={() => navigation.navigate('Home')}>
                <Text>Go back to Home</Text>
            </TouchableOpacity>
        </View>
    )
}