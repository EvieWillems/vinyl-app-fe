import AddUserCollection from "@/client/AddUserCollection";
import { useState } from "react";
import { Pressable, StyleSheet, Text } from "react-native";


export interface AddToCollectionButtonProps{
    recordId: number;
}



export function AddToCollectionButton({recordId}:AddToCollectionButtonProps) {

    const [state, setState] = useState("")

    async function pressHandler(){
    try{
        const response = await AddUserCollection(recordId,1)
        console.log(response.record)
    } catch (error){
        if (error instanceof Error){
            setState(error.message)
        }
    }

}


    return (<Pressable onPress={pressHandler} style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <Text style={styles.buttonText}>Add</Text>
    </Pressable>)
}


const styles = StyleSheet.create({
    button: {
        alignSelf: "flex-start",
        marginTop: 6,
        paddingVertical: 6,
        paddingHorizontal: 16,
        borderRadius: 999,
        backgroundColor: "#111",
    },
    pressed: { opacity: 0.6 },
    buttonText: { color: "#fff", fontWeight: "600" },
});