import React from 'react'
import { Control, Controller, FieldPath } from 'react-hook-form'
import { Field, FieldError, FieldLabel } from './ui/field'
import { Input } from './ui/input'
import z from 'zod'
import { authFormSchema } from '@/lib/utils'

const formSchema = authFormSchema('sign-up')

interface CustomInput {
    control: Control<z.infer<typeof formSchema>>,
    name: FieldPath<z.infer<typeof formSchema>>,
    label: string,
    placeholder: string,
    type: 'email' | 'password' | 'string' | 'number' | 'date'
}

const CustomInput = ({control, name, label, placeholder, type} : CustomInput ) => {
    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>
                        {label}
                    </FieldLabel>
                    <Input {...field} 
                        placeholder= {placeholder} className='input-class'
                        aria-invalid={fieldState.invalid} type={type}
                    />
                    <FieldError errors={[fieldState.error]} />
                </Field>
            )}
        />
    )
}

export default CustomInput