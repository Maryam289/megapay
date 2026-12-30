'use client';
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'

// التأكد إن الإيميل مكتوب بطريقة صحيحة || التأكد إن كلمة المرور مطابقة للشروط || التأكد إن الحقول المطلوبة مش فاضية
import { zodResolver } from "@hookform/resolvers/zod"
//  قراءة البيانات من الحقول || إظهار رسائل الأخطاء || تنفيذ عملية Submit || ربط الحقول بقواعد التحقق
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
    Field,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Controller } from "react-hook-form"
import CustomInput from './CustomInput';
import { authFormSchema } from '@/lib/utils';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { log } from 'console';


const AuthForm = ({ type }: { type: string }) => {
    const router = useRouter();
    const [user, setUser] = useState(null)
    const [activeType, setActiveType] = useState(type);
    const [isFlipping, setIsFlipping] = useState(false);
    const [isLoading, setIsLoading] = useState(false)

    // const formSchema = authFormSchema(activeType)
    const signInSchema = authFormSchema("sign-in")
    const signUpSchema = authFormSchema("sign-up")

    type SignInFormData = z.infer<typeof signInSchema>
    type SignUpFormData = z.infer<typeof signUpSchema>

    const signInForm = useForm<z.infer<typeof signInSchema>>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })

    const signUpForm = useForm<z.infer<typeof signUpSchema>>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            address: "",
            city: "",
            state: "",
            postalCode: "",
            dateOfBirth: "",
            ssn: "",
            email: "",
            password: "",
        },
    })

    // const onSubmit = async (data: z.infer<typeof formSchema>) => {
    //     setIsLoading(true)
    //     try {
    //         // sign up with appwrite & create plaid token 
    //         if (activeType === 'sign-up') {
    //             const userData = {
    //                 firstName: data.firstName,
    //             }
    //         }
    //         if (activeType === 'sign-in') {
    //             // const response = await signIn({
    //             //     email: data.email,
    //             //     password: data.password,
    //             // })
    //             // if (response) router.push('/')   
    //         }
    //     } catch (error) {
    //         console.log(error);
    //     } finally {
    //         setIsLoading(false)
    //     }
    // }

    const onSignInSubmit = async (data: SignInFormData) => {
        setIsLoading(true)

        try {
            // const response = await signIn({
            //     email: data.email,
            //     password: data.password,
            // })
            // if (response) router.push('/')   
        } catch (error) {
            console.error("Sign in error:", error)
        } finally {
            setIsLoading(false)
        }
    }

    const onSignUpSubmit = async (data: SignUpFormData) => {
        setIsLoading(true)

        try {
            const userData = {
                firstName: data.firstName,
                lastName: data.lastName,
                address: data.address,
                city: data.city,
                state: data.state,
                postalCode: data.postalCode,
                dateOfBirth: data.dateOfBirth,
                ssn: data.ssn,
                email: data.email,
                password: data.password,
            }  
        } catch (error) {
            console.error("Sign up error:", error)
        } finally {
            setIsLoading(false)
        }
    }
    return (
        <main className='auth-page'>
            <section className={`auth-card ${activeType === "sign-up" ? "is-sign-up" : "is-sign-in"}`}>
                <section className='auth-form-panel sign-in-panel'>
                    <header className='auth-logo'>
                        <Link href="/">
                            <Image src="/icons/logo-removebg.png" width={160} height={60}
                                alt="Megapay logo" priority />
                        </Link>
                    </header>

                    <div className='auth-heading'>
                        <h1>
                            {activeType === "sign-in" ? "Sign in" : "Sign up"}
                        </h1>
                        <p>
                            {activeType === "sign-in"
                                ? "Welcome back to MegaPay."
                                : "Welcome to MegaPay. Create your account."}
                        </p>
                    </div>

                    <form id='form-rhf-input'
                        onSubmit={signInForm.handleSubmit(onSignInSubmit)}
                        className='auth-form'>
                        <FieldGroup>
                            <CustomInput control={signInForm.control} name='email'
                                label="Email" placeholder='Enter your email' type='email' />
                            <CustomInput control={signInForm.control} name='password'
                                label="Password" placeholder='Enter your password' type='password' />

                            <Button type="submit" disabled={isLoading} className="auth-submit">
                                {isLoading ? (
                                    <>
                                        <Loader2 className="animate-spin" size={20} />
                                        Loading...
                                    </>
                                ) : "Sign in"}
                            </Button>
                        </FieldGroup>
                    </form>
                    <p className="auth-mobile-switch">
                        Don't have an account? 
                        <button type="button" onClick={() => setActiveType("sign-up")}>
                             Sign up
                        </button>
                    </p>
                </section>

                <section className='auth-form-panel sign-up-panel'>
                    <header className='auth-logo'>
                        <Link href="/">
                            <Image src="/icons/logo-removebg.png" width={160} height={60}
                                alt="Megapay logo" priority />
                        </Link>
                    </header>

                    <div className="auth-heading">
                        <h1>
                            {activeType === "sign-up" ? "Sign up" : "Sign in"}
                        </h1>
                        <p>
                            {activeType === "sign-up"
                                ? "Welcome to MegaPay. Create your account."
                                : "Welcome back to MegaPay."}
                        </p>
                    </div>

                    <form onSubmit={signUpForm.handleSubmit(onSignUpSubmit)}
                        className="auth-form">

                        <FieldGroup>
                            {activeType === 'sign-up' && (
                                <>
                                    <div className='flex gap-4'>
                                        <CustomInput control={signUpForm.control} name='firstName'
                                            label="First Name" placeholder='Enter your First Name' type='string' />
                                        <CustomInput control={signUpForm.control} name='lastName'
                                            label="Last Name" placeholder='Enter your Last Name' type='string' />
                                    </div>
                                    <CustomInput control={signUpForm.control} name='address'
                                        label="Address" placeholder='Enter your Address' type='string' />
                                    <CustomInput control={signUpForm.control} name='city'
                                        label="City" placeholder='Enter your City' type='string' />
                                    <div className='flex gap-4'>
                                        <CustomInput control={signUpForm.control} name='state'
                                            label="State" placeholder='ex: NY' type='string' />
                                        <CustomInput control={signUpForm.control} name='postalCode'
                                            label="Postal Code" placeholder='ex: 11111' type='number' />
                                    </div>
                                    <div className='flex gap-4'>
                                        <CustomInput control={signUpForm.control} name='dateOfBirth'
                                            label="Date Of Birth" placeholder='dd-mm-yyyy' type='date' />
                                        <CustomInput control={signUpForm.control} name='ssn'
                                            label="SSN" placeholder='ex:1234' type='number' />
                                    </div>

                                    <CustomInput control={signUpForm.control} name="email"
                                        label="Email" placeholder="Enter your email" type="email" />

                                    <CustomInput control={signUpForm.control} name="password"
                                        label="Password" placeholder="Enter your password" type="password" />
                                </>
                            )}

                            <Button type="submit" disabled={isLoading} className="auth-submit">
                                {isLoading ? (
                                    <>
                                        <Loader2 className="animate-spin" size={20} />
                                        Loading...
                                    </>
                                ) : "Sign up"}
                            </Button>
                        </FieldGroup>
                    </form>

                    <p className="auth-mobile-switch">
                        Already have an account? 
                        <button type="button" onClick={() => setActiveType("sign-in")}>
                             Sign in
                        </button>
                    </p>

                    <p className="auth-terms">
                        By signing up, you agree to our
                        <Link href="/terms"> Terms of Service </Link>
                        and
                        <Link href="/privacy"> Privacy Policy.</Link>
                    </p>
                </section>

                {/* Green sliding overlay */}
                <aside className='auth-overlay'>
                    <div className='welcome-content'>
                        <p>Welcome to MegaPay</p>
                        <h2>Hello, friend!</h2>
                        <h3>
                            {activeType === "sign-up" ? "Already have an account?"
                                : "Don't have an account?"}
                        </h3>
                        <button type="button" className="welcome-button" onClick={() => {
                            setActiveType((current) =>
                                current === "sign-in" ? "sign-up" : "sign-in")
                        }}
                        >
                            {activeType === "sign-up" ? "Log in" : "Sign up"}
                        </button>
                    </div>
                </aside>
            </section>
        </main>
    );

}

export default AuthForm