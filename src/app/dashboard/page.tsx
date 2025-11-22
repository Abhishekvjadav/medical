import Image from 'next/image';
import Header from '@/components/header';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type DiagnosisHistoryItem = {
  id: string;
  patient: string;
  patientId: string;
  date: string;
  diagnosis: 'Pneumonia' | 'Normal' | 'Brain Tumor' | 'No Tumor';
  confidence: number;
  imageId: string;
};

const mockHistory: DiagnosisHistoryItem[] = [
  {
    id: 'dx001',
    patient: 'John Doe',
    patientId: 'P001',
    date: '2023-10-26',
    diagnosis: 'Pneumonia',
    confidence: 0.93,
    imageId: 'history-1',
  },
  {
    id: 'dx002',
    patient: 'Jane Smith',
    patientId: 'P002',
    date: '2023-10-25',
    diagnosis: 'Brain Tumor',
    confidence: 0.88,
    imageId: 'history-2',
  },
  {
    id: 'dx003',
    patient: 'Robert Johnson',
    patientId: 'P003',
    date: '2023-10-25',
    diagnosis: 'Normal',
    confidence: 0.98,
    imageId: 'history-3',
  },
  {
    id: 'dx004',
    patient: 'Emily Williams',
    patientId: 'P004',
    date: '2023-10-24',
    diagnosis: 'No Tumor',
    confidence: 0.99,
    imageId: 'history-4',
  },
  {
    id: 'dx005',
    patient: 'Michael Brown',
    patientId: 'P005',
    date: '2023-10-23',
    diagnosis: 'Pneumonia',
    confidence: 0.76,
    imageId: 'history-5',
  },
];

const getConfidenceBadgeVariant = (confidence: number) => {
  if (confidence > 0.9) return 'default';
  if (confidence > 0.75) return 'secondary';
  return 'destructive';
};

const getDiagnosisBadgeVariant = (diagnosis: DiagnosisHistoryItem['diagnosis']) => {
  switch (diagnosis) {
    case 'Pneumonia':
    case 'Brain Tumor':
      return 'destructive';
    case 'Normal':
    case 'No Tumor':
      return 'default';
    default:
      return 'secondary';
  }
};


export default function DashboardPage() {
  return (
    <>
      <Header />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Diagnosis History</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead className="hidden md:table-cell">Image</TableHead>
                  <TableHead>Diagnosis</TableHead>
                  <TableHead className="text-right">Confidence</TableHead>
                  <TableHead className="hidden sm:table-cell text-right">Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockHistory.map((item) => {
                  const image = PlaceHolderImages.find(p => p.id === item.imageId);
                  return (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div className="font-medium">{item.patient}</div>
                      <div className="text-sm text-muted-foreground">{item.patientId}</div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {image && (
                        <Image
                          src={image.imageUrl}
                          alt={image.description}
                          data-ai-hint={image.imageHint}
                          width={80}
                          height={60}
                          className="rounded-md object-cover"
                        />
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getDiagnosisBadgeVariant(item.diagnosis)}>{item.diagnosis}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                       <Badge variant={getConfidenceBadgeVariant(item.confidence)} className="font-mono">
                        {(item.confidence * 100).toFixed(1)}%
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell text-right font-mono">{item.date}</TableCell>
                    <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                            <FileText className="h-4 w-4" />
                            <span className="sr-only">View Report</span>
                        </Button>
                    </TableCell>
                  </TableRow>
                )})}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
