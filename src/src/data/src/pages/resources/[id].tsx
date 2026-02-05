import { useRouter } from 'next/router';
import { caseStudies } from '../../data/resources';
import CaseStudyLayout from '../../components/CaseStudyLayout';

export default function CaseStudyPage() {
  const router = useRouter();
  const { id } = router.query;
  const study = caseStudies.find(s => s.id === id);

  if (!study) return <div>Loading...</div>;

  return <CaseStudyLayout study={study} />;
}