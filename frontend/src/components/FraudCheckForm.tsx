"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Loader2, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { checkFraud, FraudCheckResponse } from "@/lib/api";
import { useState } from "react";


const formSchema = z.object({
    cardNumber: z.string().min(13, "Card number must be at least 13 digits").max(19, "Card number must be at most 19 digits").regex(/^\d+$/, "Card number must contain only digits"),
    amount: z.coerce.number().positive("Amount must be positive"),
    ipAddress: z.string().regex(/^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/, "Invalid IP address"),
    merchantId: z.string().min(1, "Merchant ID is required"),
});

interface FraudCheckFormProps {
    onResult: (result: FraudCheckResponse) => void;
}

export function FraudCheckForm({ onResult }: FraudCheckFormProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            cardNumber: "",
            amount: 0,
            ipAddress: "127.0.0.1",
            merchantId: "MERCH-001",
        },
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsLoading(true);
        setError(null);
        try {
            const requestData: FraudCheckResponse | any = values; // Temporary cast or just use structure.
            // Actually better:
            const result = await checkFraud({
                cardNumber: values.cardNumber,
                amount: values.amount,
                ipAddress: values.ipAddress,
                merchantId: values.merchantId
            });
            onResult(result);
        } catch (err) {
            setError("Failed to check fraud. Is the backend running?");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <Card className="w-full max-w-lg mx-auto shadow-xl">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <ShieldCheck className="h-6 w-6 text-primary" />
                    <CardTitle>Fraud Detection System</CardTitle>
                </div>
                <CardDescription>
                    Enter transaction details to assess fraud risk.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="cardNumber"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Card Number</FormLabel>
                                    <FormControl>
                                        <Input placeholder="1234567812345678" {...field} />
                                    </FormControl>
                                    <FormDescription>
                                        Enter the credit card number (digits only).
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="amount"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Amount</FormLabel>
                                        <FormControl>
                                            <Input type="number" step="0.01" placeholder="100.00" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="merchantId"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Merchant ID</FormLabel>
                                        <FormControl>
                                            <Input placeholder="MERCHANT-XYZ" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="ipAddress"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>IP Address</FormLabel>
                                    <FormControl>
                                        <Input placeholder="192.168.1.1" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {error && (
                            <div className="text-sm font-medium text-destructive bg-destructive/10 p-3 rounded-md">
                                {error}
                            </div>
                        )}

                        <Button type="submit" className="w-full" disabled={isLoading}>
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Analyzing...
                                </>
                            ) : (
                                "Check Transaction"
                            )}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
