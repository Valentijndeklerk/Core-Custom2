import React from "react";
import {Card, CardTitle, CardAction, CardDescription, CardContent, CardHeader} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Separator} from "@/components/ui/separator";
import {items} from "@/lib/genarator";
import ColorItem from "@/components/item";
import { Label } from "./ui/label";
import {
  ColorPicker, ColorPickerArea, ColorPickerAreaThumb,
  ColorPickerContent, ColorPickerControl, ColorPickerEyeDropperTrigger, ColorPickerInput,
  ColorPickerSlider, ColorPickerSwatchPreview,
  ColorPickerTransparencyGrid, ColorPickerTrigger, ColorPickerView,
} from "@/components/ui/color-picker";
import {
  InputGroup, InputGroupAddon, InputGroupInput,
} from "@/components/ui/input-group";
export  function Generator() {

    const [file, setFile] = React.useState<items | null>(null);
    const [popup, setPopup] = React.useState(false);
    const [color, setColor] = React.useState("#EB5E41");
    const [fadeIn, setFadeIn] = React.useState(0);
    const [fadeOut, setFadeOut] = React.useState(0);
    const [delay, setDelay] = React.useState(0);
    const [type, setType] = React.useState<"start" | "end">("start");
    const handleAddColor = () => {
        if (file) {
            const newItems = [...file.items, {color, fadeIn, fadeOut, delay, type}];
            setFile({items: newItems});
        } else {
            setFile({items: [{color, fadeIn, fadeOut, delay, type}]});
        }
        setPopup(false);
    };
    return (
        <>
        <Card className="h-10/12 w-10/12 items-center justify-center grid grid-cols-2 gap-4 p-4">
            <Card className="w-full h-full flex flex-col p-3">

                <CardTitle>Items</CardTitle>
                <Button onClick={() => setPopup(true)}>Add Color</Button>
                <CardAction className="flex flex-col gap-2">
                    {file?.items.map((item, index) => (
                        <ColorItem key={index} value={{items: [item]}} onChange={(newValue) => {
                            if (file) {
                                const newItems = [...file.items];
                                newItems[index] = newValue.items[0];
                                setFile({items: newItems});
                            }
                        }} />
                    ))}
                </CardAction>
            </Card>
            <Card className="w-full h-full flex flex-col p-3">

            </Card>
        </Card>
        {popup && (
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                <Card className="w-1/3 h-1/3 p-4">
                    <CardHeader>
                        <CardTitle>Add Color</CardTitle>
                        <CardAction><Button variant="outline" onClick={() => setPopup(false)}>Return</Button></CardAction>
                        <CardDescription>Configure the color and its properties</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-3 gap-2 justify-center items-center">
                                    <ColorPicker
                                        onValueChange={(color) => setColor(color.toString())}
                                        value={color}
                                        className="w-full max-w-xs"
                                        defaultValue="#EB5E41"
                                        format="rgba"
                                        positioning={{ placement: "bottom-start" }}
                                    >
                                        <ColorPickerControl>
                                        <InputGroup>
                                            <InputGroupAddon>
                                            <ColorPickerTrigger className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring">
                                                <ColorPickerSwatchPreview />
                                            </ColorPickerTrigger>
                                            </InputGroupAddon>
                                            <ColorPickerInput asChild>
                                            <InputGroupInput className="font-mono uppercase" />
                                            </ColorPickerInput>
                                        </InputGroup>
                                        </ColorPickerControl>
                                        <ColorPickerContent>
                                        <ColorPickerArea>
                                            <ColorPickerAreaThumb />
                                        </ColorPickerArea>
                                        <ColorPickerView format="hsla">
                                            <div className="flex items-center gap-2">
                                            <ColorPickerEyeDropperTrigger />
                                            <div className="flex min-w-0 flex-1 flex-col gap-2">
                                                <ColorPickerSlider channel="hue" />
                                                <ColorPickerSlider channel="alpha">
                                                <ColorPickerTransparencyGrid />
                                                </ColorPickerSlider>
                                            </div>
                                            </div>
                                        </ColorPickerView>
                                        </ColorPickerContent>
                                    </ColorPicker>
                        <Input 
                          type="number"
                            value={fadeIn}
                            onChange={(e) => setFadeIn(parseFloat(e.target.value))}
                            placeholder="Fade In" />
                        <Input
                          type="number"
                            value={fadeOut}
                            onChange={(e) => setFadeOut(parseFloat(e.target.value))}
                            placeholder="Fade Out" />
                        <Input
                          type="number"
                            value={delay}
                            onChange={(e) => setDelay(parseFloat(e.target.value))}
                            placeholder="Delay" />
                        <Input
                          type="text"
                            value={type}
                            onChange={(e) => setType(e.target.value as "start" | "end")}
                            placeholder="Type" />
                        <Button onClick={() => { setPopup(false)
                            handleAddColor()
                         }} variant="default">Add Action</Button>
                    </CardContent>
                </Card>
            </div>
        )}
        </>
    );
}