import { useEffect, useState, useCallback } from 'react';
import { type Domain, type Internship, fetchDomains, fetchInternships } from './api/internifyApi';
import DomainCard from './components/DomainCard';
import StatusMessage from './components/StatusMessage';
import Navbar from './components/Navbar';
import InternshipModal from './components/InternshipModal';
import { ArrowRight } from 'lucide-react';

function App() {
  const [domains, setDomains] = useState<Domain[]>([]);
  const [internships, setInternships] = useState<Internship[]>([]);
  const [selectedDomain, setSelectedDomain] = useState<Domain | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [internshipsLoading, setInternshipsLoading] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadInternships = useCallback(async (domainId?: string) => {
    try {
      setInternshipsLoading(true);
      // If domainId is 'explore-all', we pass undefined to fetch overall internships
      const actualId = domainId === 'explore-all' ? undefined : domainId;
      const data = await fetchInternships(actualId);
      setInternships(data);
    } catch (err) {
      console.error('Failed to load internships:', err);
      setInternships([]);
    } finally {
      setInternshipsLoading(false);
    }
  }, []);

  const loadDomains = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchDomains();
      
      if (!Array.isArray(data)) {
        console.error('Domains data is not an array:', data);
        throw new Error('Invalid domains data received from server');
      }

      const activeDomains = data.filter(d => d && d.isActive);
      
      const exploreAll: Domain = {
        _id: 'explore-all',
        name: 'Explore All',
        description: 'Browse every available internship across all domains in one place.',
        isActive: true,
        courses: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      const finalDomains = [exploreAll, ...activeDomains];
      setDomains(finalDomains);
      
      if (finalDomains.length > 0) {
        setSelectedDomain(finalDomains[0]);
        loadInternships(finalDomains[0]._id);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load domains. Please try again later.');
      console.error('Error loading domains:', err);
    } finally {
      setLoading(false);
    }
  }, [loadInternships]);

  useEffect(() => {
    loadDomains();
  }, [loadDomains]);

  const handleDomainClick = (domain: Domain) => {
    setSelectedDomain(domain);
    loadInternships(domain._id);
    setIsModalOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <StatusMessage type="loading" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-2 overflow-x-hidden">
      <div className='border-b border-slate-300'>
        <Navbar />
      </div>

      <InternshipModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        domainName={selectedDomain?.name || ''}
        internships={internships}
        loading={internshipsLoading}
      />

      {/* Hero Section */}
      <section className="relative pt-6 pb-6 grid-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-slate-50 border border-slate-100 text-slate-500 text-xs font-medium mb-2">
            Aligned with <span className="text-blue-600 font-bold ml-1"> FYUGP</span> norms.
          </div>
          
          <h1 className="text-5xl sm:text-4xl font-bold text-black tracking-tight mb-3 uppercase leading-tight">
            Build Your <br />
            Skill <span className="text-blue-600 underline decoration-dashed decoration-4 underline-offset-[12px] decoration-blue-600/30">Portfolio</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-sm text-slate-500 mb-10 font-medium">
            Gain practical experience with real-world projects. Elevate your career with industry-relevant skills.
          </p>

          <div className="flex justify-center">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-normal flex items-center shadow-button transition-transform hover:translate-y-[-2px]">
              Start Internship
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          </div>

          {/* Hero Images Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-[1.8fr_1fr] gap-4 max-w-6xl mx-auto px-4 overflow-hidden">
            <div className="rounded-[1rem] w-full h-[85%] overflow-hidden shadow-lg animate-slide-left opacity-0 [animation-fill-mode:forwards]">
              <img 
                src="/images/heroimg1.png" 
                alt="Internify Dashboard" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="rounded-[1rem] w-full h-[85%] overflow-hidden shadow-lg animate-slide-right opacity-0 [animation-fill-mode:forwards]">
              <img 
                src="/images/heroimg2.png" 
                alt="Students working" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Domain Selection Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black text-slate-900 mb-2">
            Select Your <span className="text-blue-600">Domain!</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto font-medium">
            We'll curate the internship list based on your study field to find the perfect match.
          </p>
        </div>

        {error ? (
          <StatusMessage type="error" message={error} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {domains.map((domain) => (
              <DomainCard 
                key={domain._id} 
                domain={domain} 
                isSelected={selectedDomain?._id === domain._id}
                onClick={() => handleDomainClick(domain)}
              />
            ))}
          </div>
        )}
      </section>

    </div>
  );
}

export default App;
