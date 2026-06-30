import { useParams } from 'react-router-dom';
import TourViewer from '../components/TourViewer';
import { listings } from '../data/mockData';

export default function TourPage() {
  const { id } = useParams();
  const tour = listings.find((t) => t.id === id) || listings[0];
  return <TourViewer tourId={tour.id} title={tour.title} />;
}
