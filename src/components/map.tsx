'use client';

import * as React from 'react';
import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
  InfoWindow,
} from '@vis.gl/react-google-maps';
import type { Incident } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Axe, Trash2, Biohazard, HelpCircle } from 'lucide-react';

interface MapViewProps {
  incidents: Incident[];
}

const incidentIcons = {
  Cutting: (props: React.ComponentProps<typeof Axe>) => <Axe {...props} />,
  Dumping: (props: React.ComponentProps<typeof Trash2>) => <Trash2 {...props} />,
  Pollution: (props: React.ComponentProps<typeof Biohazard>) => <Biohazard {...props} />,
  Other: (props: React.ComponentProps<typeof HelpCircle>) => <HelpCircle {...props} />,
};

export function MapView({ incidents }: MapViewProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const [activeIncident, setActiveIncident] = React.useState<Incident | null>(null);

  if (!apiKey) {
    return (
      <div className="flex items-center justify-center h-full bg-muted">
        <p className="text-destructive-foreground bg-destructive p-4 rounded-md">
          Google Maps API key is missing. Please add it to your .env.local file.
        </p>
      </div>
    );
  }

  const validatedIncidents = incidents.filter(i => i.status === 'validated');
  
  const defaultPosition = validatedIncidents.length > 0
    ? { lat: validatedIncidents[0].latitude, lng: validatedIncidents[0].longitude }
    : { lat: 1.3521, lng: 103.8198 }; // Default to Singapore if no incidents

  const IncidentIcon = activeIncident ? incidentIcons[activeIncident.type] : null;

  return (
    <APIProvider apiKey={apiKey}>
      <Map
        defaultCenter={defaultPosition}
        defaultZoom={11}
        mapId="a2b1f1f3b2e3e1d"
        gestureHandling={'greedy'}
        disableDefaultUI={true}
      >
        {validatedIncidents.map((incident) => (
          <AdvancedMarker
            key={incident.id}
            position={{ lat: incident.latitude, lng: incident.longitude }}
            onClick={() => setActiveIncident(incident)}
          >
            <Pin
              background={'hsl(var(--primary))'}
              borderColor={'hsl(var(--primary-foreground))'}
              glyphColor={'hsl(var(--primary-foreground))'}
            />
          </AdvancedMarker>
        ))}
        {activeIncident && (
          <InfoWindow
            position={{ lat: activeIncident.latitude, lng: activeIncident.longitude }}
            onCloseClick={() => setActiveIncident(null)}
          >
            <div className="p-2 w-64">
              <h3 className="font-bold flex items-center gap-2">
                {IncidentIcon && <IncidentIcon className="w-4 h-4" />}
                {activeIncident.type}
              </h3>
              <p className="text-sm my-2">{activeIncident.description}</p>
              <img
                src={activeIncident.photoUrl}
                alt={activeIncident.description}
                className="rounded-md mt-2 w-full h-auto"
                width={200}
                height={150}
              />
               <p className="text-xs text-muted-foreground mt-2">Reported on {new Date(activeIncident.date).toLocaleDateString()}</p>
            </div>
          </InfoWindow>
        )}
      </Map>
    </APIProvider>
  );
}
