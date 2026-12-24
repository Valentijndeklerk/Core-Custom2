"use client"
import {item, items as itemss} from "@/lib/genarator";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Button } from "./ui/button";
import { Icon } from "lucide-react";
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaThumb,
  ColorPickerContent,
  ColorPickerControl,
  ColorPickerEyeDropperTrigger,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSwatchPreview,
  ColorPickerTransparencyGrid,
  ColorPickerTrigger,
  ColorPickerView,
} from "@/components/ui/color-picker";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select" 
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Input } from "./ui/input";

type Props = {
    value: itemss;
    onChange: (value: itemss) => void;
    onClick: () => void;
};
const items = [
  { label: "Start Gcode", value: "start" },
  { label: "End Gcode", value: "end" },

]
export default function ColorItem({ value, onChange, onClick }: Props) {
    const updateColor = (color: string) => {
        onChange({
            ...value,
            items: value.items.map((item) => ({
                ...item,
                place: item.place,
                fadeIn: item.fadeIn,
                fadeOut: item.fadeOut,
                delay: item.delay,
                color: color as string,
            })),
        });
    };
    
    return (
    <Item className="w-fit" variant="outline">
        <ItemMedia variant="icon">
        </ItemMedia>
        <ItemContent>
            <ItemDescription></ItemDescription>
        </ItemContent>
        <ItemActions>
            <ColorPicker
                onValueChange={(value) => {
                    const colorString = value.valueAsString;
                    updateColor(colorString);
                }}
                value={value.items[0]?.color}
                className="w-full"
                defaultValue="#EB5E41"
                format="hsla"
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
                value={value.items[0]?.fadeIn}
                onChange={(e) => onChange({
                    ...value,
                    items: value.items.map((item) => ({
                        ...item,
                        fadeIn: parseFloat(e.target.value),
                    })),
                })}
                placeholder="Fade In" title="Fade In"/>
            <Input
            type="number"
                value={value.items[0]?.fadeOut}
                onChange={(e) => onChange({
                    ...value,
                    items: value.items.map((item) => ({
                        ...item,
                        fadeOut: parseFloat(e.target.value),
                    })),
                })}
                placeholder="Fade Out" title="Fade Out"/>
            <Input
            type="number"
                value={value.items[0]?.delay}
                onChange={(e) => onChange({
                    ...value,
                    items: value.items.map((item) => ({
                        ...item,
                        delay: parseFloat(e.target.value),
                    })),
                })}
                placeholder="Delay" title="Delay"/>
            <Select
                value={value.items[0]?.place}
                onValueChange={(newPlace) => onChange({
                    ...value,
                    items: value.items.map((item) => ({
                        ...item,
                        place: newPlace as "starting" | "finished" | "printing" | "paused" | "resumed" | "cancelled",
                    })),
                })}
            >
                <SelectTrigger className="w-45">
                    <SelectValue placeholder="Select a place" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        {items.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                                {item.label}
                            </SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>   
            
        </ItemActions>

    </Item>
    );
}