"use client";

import React from "react";
import {Card, CardTitle, CardAction, CardDescription, CardContent, CardHeader} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Separator} from "@/components/ui/separator";
import {items} from "@/lib/genarator";
import ColorItem from "@/components/item";
import { Label } from "./ui/label";
import Preview from "./preview-wrapper";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ColorPicker, ColorPickerArea, ColorPickerAreaThumb,
  ColorPickerContent, ColorPickerControl, ColorPickerEyeDropperTrigger, ColorPickerInput,
  ColorPickerSlider, ColorPickerSwatchPreview,
  ColorPickerTransparencyGrid, ColorPickerTrigger, ColorPickerView,
} from "@/components/ui/color-picker";
import {
  InputGroup, InputGroupAddon, InputGroupInput,
} from "@/components/ui/input-group";
import { Item, ItemActions, ItemContent, ItemDescription, ItemFooter,ItemGroup, ItemHeader, ItemMedia, ItemSeparator, ItemTitle } from "./ui/item";
export  function Generator() {
 const places = [
  { label: "Starting", value: "starting" },
  { label: "Finished", value: "finished" },
  { label: "Printing", value: "printing" },
  { label: "Paused", value: "paused" },
  { label: "Resumed", value: "resumed" },
  { label: "Cancelled", value: "cancelled" },
]
    const [file, setFile] = React.useState<items | null>(null);
    const [popup, setPopup] = React.useState(false);
    const [color, setColor] = React.useState("hsla(0, 100%, 50%, 1)");
    const [fadeIn, setFadeIn] = React.useState(0);
    const [fadeOut, setFadeOut] = React.useState(0);
    const [delay, setDelay] = React.useState(0);
    const [place, setPlace] = React.useState<"starting" | "finished" | "printing" | "paused" | "resumed" | "cancelled">("starting");
    const handleAddColor = () => {
        if (file) {
            const newItems = [...file.items, {color, fadeIn, fadeOut, delay, place}];
            setFile({items: newItems});
        } else {
            setFile({items: [{color, fadeIn, fadeOut, delay, place}]});
        }
        setPopup(false);
    };
    return (
        <>
        <Card className="h-10/12 w-10/12 items-center justify-center grid grid-cols-2 gap-4 p-4">
            <Card className="w-full h-full flex flex-col p-3">

                <CardTitle>Items</CardTitle>
                <Button onClick={() => setPopup(true)}>Add Color</Button>
                <CardAction className="flex flex-col gap-2 w-full">
                    <Item variant="outline">
                        <ItemContent>
                        <ItemTitle>Preparing</ItemTitle>
                        <ItemDescription>
                            Gets Used while Pre Heating
                        </ItemDescription>
                        </ItemContent>
                        <ItemActions>
                        <Button variant="outline" size="sm">
                            Reset
                        </Button>
                        <ColorPicker
                                        onValueChange={(c)=>{setColor(c.valueAsString)}}
                                        value={color}
                                        className="w-full"
                                        defaultValue="#EB5E41"
                                        format="hsla"
                                        positioning={{ placement: "bottom-start" }}
                                    >

                                        <ColorPickerControl>
                                        <InputGroup>
                                            <InputGroupAddon>
                                            <ColorPickerTrigger title="Color" className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring">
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
                        </ItemActions>
                    </Item>
                    <Item variant="outline">
                        <ItemContent>
                        <ItemTitle>Printing</ItemTitle>
                        <ItemDescription>
                            Printing Colour
                        </ItemDescription>
                        </ItemContent>
                        <ItemActions>
                        <Button variant="outline" size="sm">
                            Reset
                        </Button>
                        <ColorPicker                                     
                                        value={color}
                                        className="w-full"
                                        defaultValue="#EB5E41"
                                        format="hsla"
                                        positioning={{ placement: "bottom-start" }}
                                    >

                                        <ColorPickerControl>
                                        <InputGroup>
                                            <InputGroupAddon>
                                            <ColorPickerTrigger title="Color" className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring">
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
                        </ItemActions>
                    </Item>
                </CardAction>
            </Card>
            <Preview color={color}></Preview>
        </Card>
        {popup && (
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                <Card className="w-1/3 h-1/3 p-4">
                    <CardHeader>
                        <CardTitle>Add Color</CardTitle>
                        <CardAction><Button variant="outline" onClick={() => setPopup(false)}>Return</Button></CardAction>
                        <CardDescription>Configure the color and its properties</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-2 justify-center items-center">
                                    <ColorPicker
                                        onValueChange={(value) => {
                                            const colorString = value.valueAsString;
                                            setColor(colorString);
                                            // ik heb nu ff geen zin om dit te fixen dus moet later nog ge beundt word 
                                        }}                                        
                                        value={color}
                                        className="w-full"
                                        defaultValue="#EB5E41"
                                        format="hsla"
                                        positioning={{ placement: "bottom-start" }}
                                    >

                                        <ColorPickerControl>
                                        <InputGroup>
                                            <InputGroupAddon>
                                            <ColorPickerTrigger title="Color" className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring">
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
                                <Select items={places} value={place} onValueChange={(newPlace) => setPlace(newPlace as "starting" | "finished" | "printing" | "paused" | "resumed" | "cancelled")}>
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Place" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                        {places.map((place) => (
                                            <SelectItem key={place.value} value={place.value}>
                                            {place.label}
                                            </SelectItem>
                                        ))}
                                        </SelectGroup>
                                    </SelectContent>
                                    </Select>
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