'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, AlertTriangle, CheckCircle, MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { submitIncidentReport } from '@/lib/actions';

const formSchema = z.object({
  type: z.enum(['Cutting', 'Dumping', 'Pollution', 'Other']),
  description: z.string().min(10, 'Please provide a detailed description.'),
  photo: z.any().refine((file) => file, 'Photo is required.'),
});

type Coords = {
  latitude: number;
  longitude: number;
};

export function IncidentReportForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [coords, setCoords] = React.useState<Coords | null>(null);
  const [locationError, setLocationError] = React.useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: '',
    },
  });

  const getLocation = () => {
    setLocationError(null);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCoords({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          toast({
            title: 'Location Acquired',
            description: 'Your current location has been successfully recorded.',
            variant: 'default',
          });
        },
        () => {
          setLocationError(
            'Unable to retrieve your location. Please enable location services in your browser.'
          );
        }
      );
    } else {
      setLocationError('Geolocation is not supported by your browser.');
    }
  };

  React.useEffect(() => {
    getLocation();
  }, []);

  const toBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!coords) {
      toast({
        title: 'Location Required',
        description: 'Please acquire your location before submitting.',
        variant: 'destructive',
      });
      return;
    }
    
    setIsSubmitting(true);
    try {
      const photoBase64 = await toBase64(values.photo);
      
      const result = await submitIncidentReport({
        ...values,
        ...coords,
        photoDataUri: photoBase64,
      });

      if (result.isValid) {
        toast({
          title: 'Report Validated!',
          description: `Thank you for your submission. ${result.validationReason}`,
          variant: 'default',
        });
        form.reset();
      } else {
        toast({
          title: 'Validation Issue',
          description: `Your report could not be validated. Reason: ${result.validationReason}`,
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Submission Failed',
        description:
          'An error occurred while submitting your report. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="space-y-4">
          <FormItem>
            <FormLabel>Current Location</FormLabel>
            <div className="flex items-center gap-4">
                <Button type="button" variant="outline" onClick={getLocation}>
                    <MapPin className="mr-2 h-4 w-4" />
                    Acquire Location
                </Button>
                {coords && (
                    <div className="flex items-center gap-2 text-sm text-green-600 font-medium">
                        <CheckCircle className="h-4 w-4" />
                        <span>Location recorded</span>
                    </div>
                )}
            </div>
            {locationError && (
              <p className="text-sm font-medium text-destructive">{locationError}</p>
            )}
             <FormDescription>
              We need your location to geotag the incident report.
            </FormDescription>
          </FormItem>


          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Incident Type</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select the type of incident" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Cutting">Mangrove Cutting</SelectItem>
                    <SelectItem value="Dumping">Waste Dumping</SelectItem>
                    <SelectItem value="Pollution">Pollution</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Provide details about the incident, e.g., what you saw, when it happened."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="photo"
            render={({ field: { onChange, ...fieldProps } }) => (
              <FormItem>
                <FormLabel>Geotagged Photo</FormLabel>
                <FormControl>
                  <Input
                    type="file"
                    accept="image/*"
                    {...fieldProps}
                    onChange={(event) =>
                      onChange(event.target.files && event.target.files[0])
                    }
                  />
                </FormControl>
                <FormDescription>
                  A clear photo of the incident is required for validation.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <Button
          type="submit"
          disabled={isSubmitting || !coords}
          className="bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          {isSubmitting ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : null}
          Submit Report
        </Button>
      </form>
    </Form>
  );
}
