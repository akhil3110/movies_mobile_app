import { icons } from '@/constants/icons'
import React from 'react'
import { Image, TextInput, View } from 'react-native'

interface props {
    onPress?: () => void,
    PlaceHolder: string 
}

const SearchBar = ({
    onPress,
    PlaceHolder
}: props) => {
  return (
    <View className='flex-row items-center bg-dark-200 rounded-full px-5 py-4'>
      <Image source={icons.search} className='size-5' resizeMode="contain" tintColor={"#ab8Bff"} />
      <TextInput  
        onPress={onPress}
        placeholder= {PlaceHolder}
        value=''
        onChangeText={() => {}}
        placeholderTextColor={"#ab8bff"}
        className='flex-1 ml-2 text-white'
      />
    </View>
  )
}

export default SearchBar