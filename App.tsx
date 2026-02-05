import { View , Text , Image , ScrollView } from 'react-native'

export default function App(){
  return(
    <ScrollView>
       
        {/* Profile */}
      <View style={{flexDirection:"row" ,alignItems:"center"}}>
        <Image style={{width: 100 , height: 100 , borderRadius: 50 , margin:20}} source={{uri:"https://wallpapers.com/images/hd/one-piece-logo-blue-cd4zqcg7h19uxoc2.jpg"}}/>

        <View>
           <Text style={{fontSize : 18 , fontWeight : "600"}}>Nasara Sangchoowong</Text>
           <Text><Text style={{fontWeight : "700"}}>9</Text>posts <Text style={{fontWeight : "600"}}>  900k</Text> followers <Text style={{fontWeight : "600"}}>  300</Text> followings</Text>
           <Text style={{fontSize : 12 , fontWeight : "600"}}>One piece fanclub</Text>
        </View>

      </View>
      {/* HightLight */}
      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:15}}>

        <View>
          <Image source={require("./assets/luffy.webp")} style={{width:80, height:80 , borderRadius:40 , borderWidth: 3,borderColor:"lightgray"}}/>
          <Text style={{textAlign:"center"}}>Luffy </Text>
        </View>

        <View>
          <Image source={require("./assets/zoro.jpeg")} style={{width:80, height:80 , borderRadius:40 , borderWidth: 3,borderColor:"lightgray"}}/>
          <Text style={{textAlign:"center"}}>Zoro </Text>
        </View>

    

        <View>
          <Image source={require("./assets/sanji.jpg")} style={{width:80, height:80 , borderRadius:40 , borderWidth: 3,borderColor:"lightgray"}}/>
          <Text style={{textAlign:"center"}}>Sanji </Text>
        </View>

        <View>
          <Image source={require("./assets/ace.webp")} style={{width:80, height:80 , borderRadius:40 , borderWidth: 3,borderColor:"lightgray"}}/>
          <Text style={{textAlign:"center"}}>Ace </Text>
        </View>

        <View>
          <Image source={require("./assets/shanks.webp")} style={{width:80, height:80 , borderRadius:40 , borderWidth: 3,borderColor:"lightgray"}}/>
          <Text style={{textAlign:"center"}}>Shank </Text>
        </View>

        <View>
          <Image source={require("./assets/whitebeard.avif")} style={{width:80, height:80 , borderRadius:40 , borderWidth: 3,borderColor:"lightgray"}}/>
          <Text style={{textAlign:"center"}}>Whitebeard </Text>
        </View>

        <View>
          <Image source={require("./assets/sabo.webp")} style={{width:80, height:80 , borderRadius:40 , borderWidth: 3,borderColor:"lightgray"}}/>
          <Text style={{textAlign:"center"}}>Sabo </Text>
        </View>
        
      </ScrollView>    

      <View style={{flexDirection:"row" , flexWrap:"wrap" , gap: 5 , marginTop: 20}}>
        <Image source={require("./assets/zorovsmih.jpg")} style={{width:"32%" , height:200}}/>
        <Image source={require("./assets/seal.webp")} style={{width:"32%" , height:200}}/>
        <Image source={require("./assets/sanjiluff.jpg")} style={{width:"32%" , height:200}}/>
        <Image source={require("./assets/wano.jpg")} style={{width:"32%" , height:200}}/>
        <Image source={require("./assets/sky.jpeg")} style={{width:"32%" , height:200}}/>
        <Image source={require("./assets/kaido.webp")} style={{width:"32%" , height:200}}/>
        <Image source={require("./assets/marine.webp")} style={{width:"32%" , height:200}}/>
        <Image source={require("./assets/saboace.webp")} style={{width:"32%" , height:200}}/>
        <Image source={require("./assets/luffykid.jpeg")} style={{width:"32%" , height:200}}/>
      </View>
    </ScrollView>
  )
}