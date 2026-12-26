"use client";
import { InputHTMLAttributes } from "react";
import { Control, FieldPath, FieldValues } from "react-hook-form";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

type Props<T extends FieldValues> = Omit<InputHTMLAttributes<HTMLInputElement>, "name"> & {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
};

function AuthField<T extends FieldValues>({ control, name, label, ...input }: Props<T>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="space-y-1">
          <FormLabel className="text-base">{label}</FormLabel>
          <FormControl>
            <Input className="rounded-none border-x-0 border-t-0 border-b border-b-primary bg-transparent px-0 focus-visible:border-b-2" {...input} {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

export default AuthField;
