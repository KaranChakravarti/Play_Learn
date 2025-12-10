"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { getPersonalizedSuggestions } from "@/ai/flows/personalized-learning-path-suggestions"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Loader2, Wand2 } from "lucide-react"
import { allAvailableModules, userInterestsOptions } from "@/lib/data"
import { useToast } from "@/hooks/use-toast"

const FormSchema = z.object({
  interests: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one interest.",
  }),
})

export default function PersonalizedSuggestions() {
  const [suggestedModules, setSuggestedModules] = useState<string[] | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      interests: [],
    },
  })

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true)
    setSuggestedModules(null)
    try {
      const suggestions = await getPersonalizedSuggestions({
        userInterests: data.interests,
        userProgress: ["Mathematics"], // Mocked: user has completed one module
        availableModules: allAvailableModules,
      })
      setSuggestedModules(suggestions.suggestedModules)
    } catch (error) {
      console.error("Failed to get suggestions:", error)
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not fetch personalized suggestions. Please try again later.",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <Wand2 className="h-6 w-6 text-accent" />
                Discover Your Next Module
              </CardTitle>
              <CardDescription>
                Select your interests and we'll suggest the best modules for you to explore next.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="interests"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel className="text-base">My Interests</FormLabel>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {userInterestsOptions.map((item) => (
                      <FormField
                        key={item}
                        control={form.control}
                        name="interests"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={item}
                              className="flex flex-row items-start space-x-3 space-y-0"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(item)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...field.value, item])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== item
                                          )
                                        )
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">
                                {item}
                              </FormLabel>
                            </FormItem>
                          )
                        }}
                      />
                    ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  "Get Suggestions"
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      {suggestedModules && (
        <div className="mt-8">
          <h3 className="text-xl font-headline font-semibold text-center mb-4">Recommended For You</h3>
          <div className="grid gap-4">
            {suggestedModules.map((moduleName, index) => (
              <Card key={index} className="bg-background">
                <CardHeader>
                  <CardTitle>{moduleName}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
