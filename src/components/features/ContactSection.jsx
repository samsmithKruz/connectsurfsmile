/* eslint-disable no-unused-vars */
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// Form schema with Zod validation
const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Invalid email address" }),
  phone: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(10, { message: "Message must be at least 10 characters" }),
});

function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  const serviceOptions = [
    { value: "css-fiber", label: "CSS Fiber" },
    { value: "css-switch", label: "CSS Switch" },
    { value: "css-mobile", label: "CSS Mobile" },
    { value: "hysip", label: "HySIP" },
    { value: "general", label: "General Inquiry" },
  ];

  // Dummy endpoint - replace with actual API endpoint
  const onSubmit = async (data) => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      console.log("Form submitted:", data);
      
      // Show success toast
      toast.success("Message sent successfully!", {
        description: "We'll get back to you within 24 hours.",
        duration: 5000,
      });
      
      form.reset();
    } catch (error) {
      // Show error toast
      toast.error("Something went wrong", {
        description: "Please try again or call us directly.",
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="w-full bg-white py-20 lg:py-28 overflow-hidden">
      <div className="container mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 mb-4">
            <div className="w-1 h-6 bg-[#f55b09] rounded-full"></div>
            <span className="text-sm font-semibold uppercase tracking-wider text-[#736563]">
              Contact Us
            </span>
          </div>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#210f0d] mb-6">
            Get in{" "}
            <span className="relative">
              <span className="relative z-10 text-[#f55b09]">Touch</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-[#f55b09]/20 -z-0 rounded-full"></span>
            </span>
          </h2>
          <p className="text-lg text-[#736563]">
            Have questions about our services? Need support? We're here to help.
            Send us a message and we'll respond within 24 hours.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          {/* Left Column - Contact Information Cards */}
          <div className="w-full lg:w-1/3 space-y-6">
            {/* Visit Us Card */}
            <Card className="border-[#dacecd]/30 bg-[#f3ede7]/30 shadow-none">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-[#f55b09]/10 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-[#f55b09]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#210f0d] mb-2">Visit Us</h3>
                <p className="text-[#736563] leading-relaxed">
                  EniPaul Plaza, 253 Oron Road,<br />
                  Uyo, Akwa Ibom State,<br />
                  Nigeria
                </p>
              </CardContent>
            </Card>

            {/* Email Card */}
            <Card className="border-[#dacecd]/30 bg-[#f3ede7]/30 shadow-none">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-[#f55b09]/10 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-[#f55b09]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#210f0d] mb-2">Email Us</h3>
                <a href="mailto:hello@connectsurfsmile.com" className="text-[#f55b09] hover:underline block mb-1">
                  hello@connectsurfsmile.com
                </a>
                <p className="text-sm text-[#736563] mt-2">We reply within 24 hours</p>
              </CardContent>
            </Card>

            {/* Call Us Card */}
            <Card className="border-[#dacecd]/30 bg-[#f3ede7]/30 shadow-none">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-[#f55b09]/10 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-[#f55b09]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#210f0d] mb-2">Call Us</h3>
                <a href="tel:02085910000" className="text-[#f55b09] hover:underline block">
                  020 8591 0000
                </a>
                <p className="text-sm text-[#736563] mt-2">
                  Mon-Fri: 9:00AM - 5:00PM<br />
                  Saturday: 10:00AM - 2:00PM
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Contact Form  */}
          <div className="w-full lg:w-2/3">
            <Card className="border-[#dacecd]/30 shadow-none">
              <CardContent className="p-8 lg:p-10">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    
                    {/* Name Field */}
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[#210f0d]">
                            Full Name <span className="text-[#f55b09]">*</span>
                          </FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="John Doe" 
                              {...field}
                              className="bg-[#f3ede7]/30 border-[#dacecd]/50 focus:border-[#f55b09] focus:ring-[#f55b09]/20"
                            />
                          </FormControl>
                          <FormMessage className="text-red-500" />
                        </FormItem>
                      )}
                    />

                    {/* Email Field */}
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[#210f0d]">
                            Email Address <span className="text-[#f55b09]">*</span>
                          </FormLabel>
                          <FormControl>
                            <Input 
                              type="email" 
                              placeholder="hello@example.com" 
                              {...field}
                              className="bg-[#f3ede7]/30 border-[#dacecd]/50 focus:border-[#f55b09] focus:ring-[#f55b09]/20"
                            />
                          </FormControl>
                          <FormMessage className="text-red-500" />
                        </FormItem>
                      )}
                    />

                    {/* Phone Field */}
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[#210f0d]">Phone Number</FormLabel>
                          <FormControl>
                            <Input 
                              type="tel" 
                              placeholder="020 8591 0000" 
                              {...field}
                              className="bg-[#f3ede7]/30 border-[#dacecd]/50 focus:border-[#f55b09] focus:ring-[#f55b09]/20"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Service Selection */}
                    <FormField
                      control={form.control}
                      name="service"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[#210f0d]">I'm interested in</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-[#f3ede7]/30 border-[#dacecd]/50 focus:border-[#f55b09] focus:ring-[#f55b09]/20 w-full cursor-pointer">
                                <SelectValue placeholder="Select a service" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {serviceOptions.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Message Field */}
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[#210f0d]">
                            Message <span className="text-[#f55b09]">*</span>
                          </FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell us how we can help you..."
                              className="bg-[#f3ede7]/30 border-[#dacecd]/50 focus:border-[#f55b09] focus:ring-[#f55b09]/20 resize-none min-h-[120px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="text-red-500" />
                        </FormItem>
                      )}
                    />

                    {/* Submit Button */}
                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full lg:w-auto cursor-pointer px-8 py-6 bg-[#f55b09] hover:bg-[#e04e00] text-white font-semibold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center space-x-2">
                          <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span>Sending...</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2">
                          <span>Send Message</span>
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </div>
                      )}
                    </Button>

                    <p className="text-xs text-[#736563] mt-4">
                      By submitting this form, you agree to our privacy policy and consent to being contacted.
                    </p>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;