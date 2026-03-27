import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronUp } from 'lucide-react';
import BookingHeader from '../components/BookingHeader';

const BookingDetailsPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const [reservationOpen, setReservationOpen] = useState(true);
  const [flightOpen, setFlightOpen] = useState(false);
  const [specialRequestsOpen, setSpecialRequestsOpen] = useState(false);
  const [bookingSummaryOpen, setBookingSummaryOpen] = useState(true);
  
  const [countrySearch, setCountrySearch] = useState('');
  const [phoneCountrySearch, setPhoneCountrySearch] = useState('');
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [showPhoneDropdown, setShowPhoneDropdown] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    firstName: '',
    lastName: '',
    email: '',
    confirmEmail: '',
    country: '',
    phoneCountry: 'RW',
    telephone: '',
    arrivalFlightNumber: '',
    arrivalDate: '',
    arrivalTime: '',
    departureFlightNumber: '',
    departureDate: '',
    departureTime: '',
    specialRequests: '',
    newsletter: false
  });

  // Comprehensive list of all world countries with flags and dial codes
  const countryCodes = [
    { code: 'AF', name: 'Afghanistan', flag: '🇦🇫', dial: '+93' },
    { code: 'AL', name: 'Albania', flag: '🇦🇱', dial: '+355' },
    { code: 'DZ', name: 'Algeria', flag: '🇩🇿', dial: '+213' },
    { code: 'AD', name: 'Andorra', flag: '🇦🇩', dial: '+376' },
    { code: 'AO', name: 'Angola', flag: '🇦🇴', dial: '+244' },
    { code: 'AR', name: 'Argentina', flag: '🇦🇷', dial: '+54' },
    { code: 'AM', name: 'Armenia', flag: '🇦🇲', dial: '+374' },
    { code: 'AU', name: 'Australia', flag: '🇦🇺', dial: '+61' },
    { code: 'AT', name: 'Austria', flag: '🇦🇹', dial: '+43' },
    { code: 'AZ', name: 'Azerbaijan', flag: '🇦🇿', dial: '+994' },
    { code: 'BS', name: 'Bahamas', flag: '🇧🇸', dial: '+1-242' },
    { code: 'BH', name: 'Bahrain', flag: '🇧🇭', dial: '+973' },
    { code: 'BD', name: 'Bangladesh', flag: '🇧🇩', dial: '+880' },
    { code: 'BB', name: 'Barbados', flag: '🇧🇧', dial: '+1-246' },
    { code: 'BY', name: 'Belarus', flag: '🇧🇾', dial: '+375' },
    { code: 'BE', name: 'Belgium', flag: '🇧🇪', dial: '+32' },
    { code: 'BZ', name: 'Belize', flag: '🇧🇿', dial: '+501' },
    { code: 'BJ', name: 'Benin', flag: '🇧🇯', dial: '+229' },
    { code: 'BT', name: 'Bhutan', flag: '🇧🇹', dial: '+975' },
    { code: 'BO', name: 'Bolivia', flag: '🇧🇴', dial: '+591' },
    { code: 'BA', name: 'Bosnia and Herzegovina', flag: '🇧🇦', dial: '+387' },
    { code: 'BW', name: 'Botswana', flag: '🇧🇼', dial: '+267' },
    { code: 'BR', name: 'Brazil', flag: '🇧🇷', dial: '+55' },
    { code: 'BN', name: 'Brunei', flag: '🇧🇳', dial: '+673' },
    { code: 'BG', name: 'Bulgaria', flag: '🇧🇬', dial: '+359' },
    { code: 'BF', name: 'Burkina Faso', flag: '🇧🇫', dial: '+226' },
    { code: 'BI', name: 'Burundi', flag: '🇧🇮', dial: '+257' },
    { code: 'KH', name: 'Cambodia', flag: '🇰🇭', dial: '+855' },
    { code: 'CM', name: 'Cameroon', flag: '🇨🇲', dial: '+237' },
    { code: 'CA', name: 'Canada', flag: '🇨🇦', dial: '+1' },
    { code: 'CV', name: 'Cape Verde', flag: '🇨🇻', dial: '+238' },
    { code: 'CF', name: 'Central African Republic', flag: '🇨🇫', dial: '+236' },
    { code: 'TD', name: 'Chad', flag: '🇹🇩', dial: '+235' },
    { code: 'CL', name: 'Chile', flag: '🇨🇱', dial: '+56' },
    { code: 'CN', name: 'China', flag: '🇨🇳', dial: '+86' },
    { code: 'CO', name: 'Colombia', flag: '🇨🇴', dial: '+57' },
    { code: 'KM', name: 'Comoros', flag: '🇰🇲', dial: '+269' },
    { code: 'CG', name: 'Congo', flag: '🇨🇬', dial: '+242' },
    { code: 'CR', name: 'Costa Rica', flag: '🇨🇷', dial: '+506' },
    { code: 'HR', name: 'Croatia', flag: '🇭🇷', dial: '+385' },
    { code: 'CU', name: 'Cuba', flag: '🇨🇺', dial: '+53' },
    { code: 'CY', name: 'Cyprus', flag: '🇨🇾', dial: '+357' },
    { code: 'CZ', name: 'Czech Republic', flag: '🇨🇿', dial: '+420' },
    { code: 'DK', name: 'Denmark', flag: '🇩🇰', dial: '+45' },
    { code: 'DJ', name: 'Djibouti', flag: '🇩🇯', dial: '+253' },
    { code: 'DM', name: 'Dominica', flag: '🇩🇲', dial: '+1-767' },
    { code: 'DO', name: 'Dominican Republic', flag: '🇩🇴', dial: '+1-809' },
    { code: 'EC', name: 'Ecuador', flag: '🇪🇨', dial: '+593' },
    { code: 'EG', name: 'Egypt', flag: '🇪🇬', dial: '+20' },
    { code: 'SV', name: 'El Salvador', flag: '🇸🇻', dial: '+503' },
    { code: 'GQ', name: 'Equatorial Guinea', flag: '🇬🇶', dial: '+240' },
    { code: 'ER', name: 'Eritrea', flag: '🇪🇷', dial: '+291' },
    { code: 'EE', name: 'Estonia', flag: '🇪🇪', dial: '+372' },
    { code: 'ET', name: 'Ethiopia', flag: '🇪🇹', dial: '+251' },
    { code: 'FJ', name: 'Fiji', flag: '🇫🇯', dial: '+679' },
    { code: 'FI', name: 'Finland', flag: '🇫🇮', dial: '+358' },
    { code: 'FR', name: 'France', flag: '🇫🇷', dial: '+33' },
    { code: 'GA', name: 'Gabon', flag: '🇬🇦', dial: '+241' },
    { code: 'GM', name: 'Gambia', flag: '🇬🇲', dial: '+220' },
    { code: 'GE', name: 'Georgia', flag: '🇬🇪', dial: '+995' },
    { code: 'DE', name: 'Germany', flag: '🇩🇪', dial: '+49' },
    { code: 'GH', name: 'Ghana', flag: '🇬🇭', dial: '+233' },
    { code: 'GR', name: 'Greece', flag: '🇬🇷', dial: '+30' },
    { code: 'GD', name: 'Grenada', flag: '🇬🇩', dial: '+1-473' },
    { code: 'GT', name: 'Guatemala', flag: '🇬🇹', dial: '+502' },
    { code: 'GN', name: 'Guinea', flag: '🇬🇳', dial: '+224' },
    { code: 'GW', name: 'Guinea-Bissau', flag: '🇬🇼', dial: '+245' },
    { code: 'GY', name: 'Guyana', flag: '🇬🇾', dial: '+592' },
    { code: 'HT', name: 'Haiti', flag: '🇭🇹', dial: '+509' },
    { code: 'HN', name: 'Honduras', flag: '🇭🇳', dial: '+504' },
    { code: 'HU', name: 'Hungary', flag: '🇭🇺', dial: '+36' },
    { code: 'IS', name: 'Iceland', flag: '🇮🇸', dial: '+354' },
    { code: 'IN', name: 'India', flag: '🇮🇳', dial: '+91' },
    { code: 'ID', name: 'Indonesia', flag: '🇮🇩', dial: '+62' },
    { code: 'IR', name: 'Iran', flag: '🇮🇷', dial: '+98' },
    { code: 'IQ', name: 'Iraq', flag: '🇮🇶', dial: '+964' },
    { code: 'IE', name: 'Ireland', flag: '🇮🇪', dial: '+353' },
    { code: 'IL', name: 'Israel', flag: '🇮🇱', dial: '+972' },
    { code: 'IT', name: 'Italy', flag: '🇮🇹', dial: '+39' },
    { code: 'JM', name: 'Jamaica', flag: '🇯🇲', dial: '+1-876' },
    { code: 'JP', name: 'Japan', flag: '🇯🇵', dial: '+81' },
    { code: 'JO', name: 'Jordan', flag: '🇯🇴', dial: '+962' },
    { code: 'KZ', name: 'Kazakhstan', flag: '🇰🇿', dial: '+7' },
    { code: 'KE', name: 'Kenya', flag: '🇰🇪', dial: '+254' },
    { code: 'KI', name: 'Kiribati', flag: '🇰🇮', dial: '+686' },
    { code: 'KW', name: 'Kuwait', flag: '🇰🇼', dial: '+965' },
    { code: 'KG', name: 'Kyrgyzstan', flag: '🇰🇬', dial: '+996' },
    { code: 'LA', name: 'Laos', flag: '🇱🇦', dial: '+856' },
    { code: 'LV', name: 'Latvia', flag: '🇱🇻', dial: '+371' },
    { code: 'LB', name: 'Lebanon', flag: '🇱🇧', dial: '+961' },
    { code: 'LS', name: 'Lesotho', flag: '🇱🇸', dial: '+266' },
    { code: 'LR', name: 'Liberia', flag: '🇱🇷', dial: '+231' },
    { code: 'LY', name: 'Libya', flag: '🇱🇾', dial: '+218' },
    { code: 'LI', name: 'Liechtenstein', flag: '🇱🇮', dial: '+423' },
    { code: 'LT', name: 'Lithuania', flag: '🇱🇹', dial: '+370' },
    { code: 'LU', name: 'Luxembourg', flag: '🇱🇺', dial: '+352' },
    { code: 'MG', name: 'Madagascar', flag: '🇲🇬', dial: '+261' },
    { code: 'MW', name: 'Malawi', flag: '🇲🇼', dial: '+265' },
    { code: 'MY', name: 'Malaysia', flag: '🇲🇾', dial: '+60' },
    { code: 'MV', name: 'Maldives', flag: '🇲🇻', dial: '+960' },
    { code: 'ML', name: 'Mali', flag: '🇲🇱', dial: '+223' },
    { code: 'MT', name: 'Malta', flag: '🇲🇹', dial: '+356' },
    { code: 'MH', name: 'Marshall Islands', flag: '🇲🇭', dial: '+692' },
    { code: 'MR', name: 'Mauritania', flag: '🇲🇷', dial: '+222' },
    { code: 'MU', name: 'Mauritius', flag: '🇲🇺', dial: '+230' },
    { code: 'MX', name: 'Mexico', flag: '🇲🇽', dial: '+52' },
    { code: 'FM', name: 'Micronesia', flag: '🇫🇲', dial: '+691' },
    { code: 'MD', name: 'Moldova', flag: '🇲🇩', dial: '+373' },
    { code: 'MC', name: 'Monaco', flag: '🇲🇨', dial: '+377' },
    { code: 'MN', name: 'Mongolia', flag: '🇲🇳', dial: '+976' },
    { code: 'ME', name: 'Montenegro', flag: '🇲🇪', dial: '+382' },
    { code: 'MA', name: 'Morocco', flag: '🇲🇦', dial: '+212' },
    { code: 'MZ', name: 'Mozambique', flag: '🇲🇿', dial: '+258' },
    { code: 'MM', name: 'Myanmar', flag: '🇲🇲', dial: '+95' },
    { code: 'NA', name: 'Namibia', flag: '🇳🇦', dial: '+264' },
    { code: 'NR', name: 'Nauru', flag: '🇳🇷', dial: '+674' },
    { code: 'NP', name: 'Nepal', flag: '🇳🇵', dial: '+977' },
    { code: 'NL', name: 'Netherlands', flag: '🇳🇱', dial: '+31' },
    { code: 'NZ', name: 'New Zealand', flag: '🇳🇿', dial: '+64' },
    { code: 'NI', name: 'Nicaragua', flag: '🇳🇮', dial: '+505' },
    { code: 'NE', name: 'Niger', flag: '🇳🇪', dial: '+227' },
    { code: 'NG', name: 'Nigeria', flag: '🇳🇬', dial: '+234' },
    { code: 'KP', name: 'North Korea', flag: '🇰🇵', dial: '+850' },
    { code: 'MK', name: 'North Macedonia', flag: '🇲🇰', dial: '+389' },
    { code: 'NO', name: 'Norway', flag: '🇳🇴', dial: '+47' },
    { code: 'OM', name: 'Oman', flag: '🇴🇲', dial: '+968' },
    { code: 'PK', name: 'Pakistan', flag: '🇵🇰', dial: '+92' },
    { code: 'PW', name: 'Palau', flag: '🇵🇼', dial: '+680' },
    { code: 'PA', name: 'Panama', flag: '🇵🇦', dial: '+507' },
    { code: 'PG', name: 'Papua New Guinea', flag: '🇵🇬', dial: '+675' },
    { code: 'PY', name: 'Paraguay', flag: '🇵🇾', dial: '+595' },
    { code: 'PE', name: 'Peru', flag: '🇵🇪', dial: '+51' },
    { code: 'PH', name: 'Philippines', flag: '🇵🇭', dial: '+63' },
    { code: 'PL', name: 'Poland', flag: '🇵🇱', dial: '+48' },
    { code: 'PT', name: 'Portugal', flag: '🇵🇹', dial: '+351' },
    { code: 'QA', name: 'Qatar', flag: '🇶🇦', dial: '+974' },
    { code: 'RO', name: 'Romania', flag: '🇷🇴', dial: '+40' },
    { code: 'RU', name: 'Russia', flag: '🇷🇺', dial: '+7' },
    { code: 'RW', name: 'Rwanda', flag: '🇷🇼', dial: '+250' },
    { code: 'KN', name: 'Saint Kitts and Nevis', flag: '🇰🇳', dial: '+1-869' },
    { code: 'LC', name: 'Saint Lucia', flag: '🇱🇨', dial: '+1-758' },
    { code: 'VC', name: 'Saint Vincent and the Grenadines', flag: '🇻🇨', dial: '+1-784' },
    { code: 'WS', name: 'Samoa', flag: '🇼🇸', dial: '+685' },
    { code: 'SM', name: 'San Marino', flag: '🇸🇲', dial: '+378' },
    { code: 'ST', name: 'Sao Tome and Principe', flag: '🇸🇹', dial: '+239' },
    { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦', dial: '+966' },
    { code: 'SN', name: 'Senegal', flag: '🇸🇳', dial: '+221' },
    { code: 'RS', name: 'Serbia', flag: '🇷🇸', dial: '+381' },
    { code: 'SC', name: 'Seychelles', flag: '🇸🇨', dial: '+248' },
    { code: 'SL', name: 'Sierra Leone', flag: '🇸🇱', dial: '+232' },
    { code: 'SG', name: 'Singapore', flag: '🇸🇬', dial: '+65' },
    { code: 'SK', name: 'Slovakia', flag: '🇸🇰', dial: '+421' },
    { code: 'SI', name: 'Slovenia', flag: '🇸🇮', dial: '+386' },
    { code: 'SB', name: 'Solomon Islands', flag: '🇸🇧', dial: '+677' },
    { code: 'SO', name: 'Somalia', flag: '🇸🇴', dial: '+252' },
    { code: 'ZA', name: 'South Africa', flag: '🇿🇦', dial: '+27' },
    { code: 'KR', name: 'South Korea', flag: '🇰🇷', dial: '+82' },
    { code: 'SS', name: 'South Sudan', flag: '🇸🇸', dial: '+211' },
    { code: 'ES', name: 'Spain', flag: '🇪🇸', dial: '+34' },
    { code: 'LK', name: 'Sri Lanka', flag: '🇱🇰', dial: '+94' },
    { code: 'SD', name: 'Sudan', flag: '🇸🇩', dial: '+249' },
    { code: 'SR', name: 'Suriname', flag: '🇸🇷', dial: '+597' },
    { code: 'SE', name: 'Sweden', flag: '🇸🇪', dial: '+46' },
    { code: 'CH', name: 'Switzerland', flag: '🇨🇭', dial: '+41' },
    { code: 'SY', name: 'Syria', flag: '🇸🇾', dial: '+963' },
    { code: 'TW', name: 'Taiwan', flag: '🇹🇼', dial: '+886' },
    { code: 'TJ', name: 'Tajikistan', flag: '🇹🇯', dial: '+992' },
    { code: 'TZ', name: 'Tanzania', flag: '🇹🇿', dial: '+255' },
    { code: 'TH', name: 'Thailand', flag: '🇹🇭', dial: '+66' },
    { code: 'TL', name: 'Timor-Leste', flag: '🇹🇱', dial: '+670' },
    { code: 'TG', name: 'Togo', flag: '🇹🇬', dial: '+228' },
    { code: 'TO', name: 'Tonga', flag: '🇹🇴', dial: '+676' },
    { code: 'TT', name: 'Trinidad and Tobago', flag: '🇹🇹', dial: '+1-868' },
    { code: 'TN', name: 'Tunisia', flag: '🇹🇳', dial: '+216' },
    { code: 'TR', name: 'Turkey', flag: '🇹🇷', dial: '+90' },
    { code: 'TM', name: 'Turkmenistan', flag: '🇹🇲', dial: '+993' },
    { code: 'TV', name: 'Tuvalu', flag: '🇹🇻', dial: '+688' },
    { code: 'UG', name: 'Uganda', flag: '🇺🇬', dial: '+256' },
    { code: 'UA', name: 'Ukraine', flag: '🇺🇦', dial: '+380' },
    { code: 'AE', name: 'United Arab Emirates', flag: '🇦🇪', dial: '+971' },
    { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', dial: '+44' },
    { code: 'US', name: 'United States', flag: '🇺🇸', dial: '+1' },
    { code: 'UY', name: 'Uruguay', flag: '🇺🇾', dial: '+598' },
    { code: 'UZ', name: 'Uzbekistan', flag: '🇺🇿', dial: '+998' },
    { code: 'VU', name: 'Vanuatu', flag: '🇻🇺', dial: '+678' },
    { code: 'VA', name: 'Vatican City', flag: '🇻🇦', dial: '+379' },
    { code: 'VE', name: 'Venezuela', flag: '🇻🇪', dial: '+58' },
    { code: 'VN', name: 'Vietnam', flag: '🇻🇳', dial: '+84' },
    { code: 'YE', name: 'Yemen', flag: '🇾🇪', dial: '+967' },
    { code: 'ZM', name: 'Zambia', flag: '🇿🇲', dial: '+260' },
    { code: 'ZW', name: 'Zimbabwe', flag: '🇿🇼', dial: '+263' }
  ];

  const selectedCountry = countryCodes.find(c => c.code === formData.phoneCountry) || countryCodes[0];

  // Filter countries based on search
  const filteredCountries = countryCodes.filter(country =>
    country.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
    country.code.toLowerCase().includes(countrySearch.toLowerCase())
  );

  const filteredPhoneCountries = countryCodes.filter(country =>
    country.name.toLowerCase().includes(phoneCountrySearch.toLowerCase()) ||
    country.dial.includes(phoneCountrySearch) ||
    country.code.toLowerCase().includes(phoneCountrySearch.toLowerCase())
  );

  // Get booking data from URL params
  const roomId = searchParams.get('roomId');
  const checkIn = searchParams.get('checkIn');
  const checkOut = searchParams.get('checkOut');
  const adults = searchParams.get('adults');
  const roomName = searchParams.get('roomName');
  const packageRate = searchParams.get('packageRate');
  const totalPrice = searchParams.get('totalPrice');

  // Calculate number of nights
  const numberOfNights = checkIn && checkOut 
    ? Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const options: Intl.DateTimeFormatOptions = { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Store booking data in sessionStorage to pass to payment page
    const bookingData = {
      // Guest Information
      title: formData.title,
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      country: formData.country,
      phoneCountry: formData.phoneCountry,
      telephone: formData.telephone,
      
      // Booking Information
      roomId,
      resortId: searchParams.get('resortId'),
      checkInDate: checkIn,
      checkOutDate: checkOut,
      adults: parseInt(adults || '1'),
      children: 0,
      
      // Pricing
      subtotal: parseFloat(packageRate || '0'),
      taxAmount: parseFloat(totalPrice || '0') - parseFloat(packageRate || '0'),
      totalAmount: parseFloat(totalPrice || '0'),
      
      // Additional Information
      specialRequests: formData.specialRequests,
      arrivalFlightNumber: formData.arrivalFlightNumber,
      arrivalDate: formData.arrivalDate,
      arrivalTime: formData.arrivalTime,
      departureFlightNumber: formData.departureFlightNumber,
      departureDate: formData.departureDate,
      departureTime: formData.departureTime,
      newsletter: formData.newsletter,
    };

    sessionStorage.setItem('pendingBooking', JSON.stringify(bookingData));

    // Navigate to payment page with booking summary data
    const params = new URLSearchParams({
      checkIn: checkIn || '',
      checkOut: checkOut || '',
      adults: adults || '1',
      roomName: roomName || '',
      packageRate: packageRate || '0',
      totalPrice: totalPrice || '0',
    });

    navigate(`/booking-payment?${params.toString()}`);
  };

  return (
    <>
      <BookingHeader />
      <div className="min-h-screen bg-white pt-20 animate-fadeIn">
        {/* Progress Stepper */}
        <div className="border-b border-stone-200 py-8 animate-slideDown">
          <div className="max-w-4xl mx-auto px-4">
            <div className="flex items-center justify-between">
            {/* Step 1 - Completed */}
            <div className="flex flex-col items-center flex-1">
              <div className="w-12 h-12 rounded-full bg-stone-500 flex items-center justify-center text-white mb-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-[10px] font-montserrat tracking-widest uppercase text-stone-400">
                SEARCH RESULTS
              </span>
            </div>

            {/* Line */}
            <div className="flex-1 h-px bg-stone-300 -mt-6"></div>

            {/* Step 2 - Active */}
            <div className="flex flex-col items-center flex-1">
              <div className="w-12 h-12 rounded-full border-2 border-stone-900 flex items-center justify-center text-stone-900 font-bold mb-2">
                02
              </div>
              <span className="text-[10px] font-montserrat tracking-widest uppercase text-stone-900 font-bold">
                YOUR DETAILS
              </span>
            </div>

            {/* Line */}
            <div className="flex-1 h-px bg-stone-300 -mt-6"></div>

            {/* Step 3 - Pending */}
            <div className="flex flex-col items-center flex-1">
              <div className="w-12 h-12 rounded-full border-2 border-stone-300 flex items-center justify-center text-stone-400 font-bold mb-2">
                03
              </div>
              <span className="text-[10px] font-montserrat tracking-widest uppercase text-stone-400">
                CONFIRMATION
              </span>
            </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 py-12 animate-slideUp">
          <h1 className="text-3xl font-montserrat text-center mb-12 tracking-wider">YOUR DETAILS</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Form */}
            <div className="lg:col-span-2 space-y-6">
            {/* Reservation Information */}
            <div className="border border-stone-200">
              <button
                onClick={() => setReservationOpen(!reservationOpen)}
                className="w-full flex items-center justify-between p-4 bg-white hover:bg-stone-50"
              >
                <span className="text-sm font-montserrat tracking-wider uppercase font-bold">
                  RESERVATION INFORMATION
                </span>
                {reservationOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>

              {reservationOpen && (
                <div className="p-6 border-t border-stone-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">
                        TITLE*
                      </label>
                      <select
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900"
                        required
                      >
                        <option value="">CHOOSE TITLE</option>
                        <option value="Mr">Mr</option>
                        <option value="Mrs">Mrs</option>
                        <option value="Ms">Ms</option>
                        <option value="Dr">Dr</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">
                        EMAIL*
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">
                        FIRST NAME*
                      </label>
                      <input
                        type="text"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900"
                        required
                      />
                    </div>
                 <div>
                      <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">
                        LAST NAME*
                      </label>
                      <input
                        type="text"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">
                        CONFIRM EMAIL*
                      </label>
                      <input
                        type="email"
                        value={formData.confirmEmail}
                        onChange={(e) => setFormData({ ...formData, confirmEmail: e.target.value })}
                        className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900"
                        required
                      />
                    </div>


                    <div className="relative">
                      <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">
                        COUNTRY OF RESIDENCE*
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={formData.country || countrySearch}
                          onChange={(e) => {
                            setCountrySearch(e.target.value);
                            setFormData({ ...formData, country: '' });
                            setShowCountryDropdown(true);
                          }}
                          onFocus={() => setShowCountryDropdown(true)}
                          placeholder="Search or select country..."
                          className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900"
                          required
                        />
                        {showCountryDropdown && (
                          <div className="absolute z-50 w-full mt-1 bg-white border border-stone-300 max-h-60 overflow-y-auto shadow-lg">
                            {filteredCountries.length > 0 ? (
                              filteredCountries.map((country) => (
                                <div
                                  key={country.code}
                                  onClick={() => {
                                    setFormData({ ...formData, country: country.name.toUpperCase() });
                                    setCountrySearch('');
                                    setShowCountryDropdown(false);
                                  }}
                                  className="px-4 py-2 hover:bg-stone-100 cursor-pointer text-sm font-montserrat flex items-center gap-2"
                                >
                                  <span className="text-xl">{country.flag}</span>
                                  <span>{country.name}</span>
                                </div>
                              ))
                            ) : (
                              <div className="px-4 py-2 text-sm font-montserrat text-stone-500">
                                No countries found
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                      {showCountryDropdown && (
                        <div
                          className="fixed inset-0 z-40"
                          onClick={() => setShowCountryDropdown(false)}
                        />
                      )}
                    </div>

                    <div className="md:col-span-2 relative">
                      <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">
                        TELEPHONE NUMBER*
                      </label>
                      <div className="flex">
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => setShowPhoneDropdown(!showPhoneDropdown)}
                            className="border border-stone-300 border-r-0 px-3 py-3 bg-stone-50 text-sm font-montserrat focus:outline-none focus:border-stone-900 cursor-pointer flex items-center gap-2 min-w-[120px]"
                          >
                            <span className="text-xl">{selectedCountry.flag}</span>
                            <span>{selectedCountry.dial}</span>
                            <ChevronDown size={14} />
                          </button>
                          {showPhoneDropdown && (
                            <>
                              <div className="absolute z-50 left-0 top-full mt-1 bg-white border border-stone-300 w-80 shadow-lg">
                                <div className="p-2 border-b border-stone-200">
                                  <input
                                    type="text"
                                    value={phoneCountrySearch}
                                    onChange={(e) => setPhoneCountrySearch(e.target.value)}
                                    placeholder="Search country or code..."
                                    className="w-full border border-stone-300 px-3 py-2 text-sm font-montserrat focus:outline-none focus:border-stone-900"
                                    autoFocus
                                  />
                                </div>
                                <div className="max-h-60 overflow-y-auto">
                                  {filteredPhoneCountries.length > 0 ? (
                                    filteredPhoneCountries.map((country) => (
                                      <div
                                        key={country.code}
                                        onClick={() => {
                                          setFormData({ ...formData, phoneCountry: country.code });
                                          setPhoneCountrySearch('');
                                          setShowPhoneDropdown(false);
                                        }}
                                        className="px-4 py-2 hover:bg-stone-100 cursor-pointer text-sm font-montserrat flex items-center gap-3"
                                      >
                                        <span className="text-xl">{country.flag}</span>
                                        <span className="flex-1">{country.name}</span>
                                        <span className="text-stone-600">{country.dial}</span>
                                      </div>
                                    ))
                                  ) : (
                                    <div className="px-4 py-2 text-sm font-montserrat text-stone-500">
                                      No countries found
                                    </div>
                                  )}
                                </div>
                              </div>
                              <div
                                className="fixed inset-0 z-40"
                                onClick={() => {
                                  setShowPhoneDropdown(false);
                                  setPhoneCountrySearch('');
                                }}
                              />
                            </>
                          )}
                        </div>
                        <input
                          type="tel"
                          value={formData.telephone}
                          onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                          className="flex-1 border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900"
                          placeholder={`e.g. ${selectedCountry.dial === '+1' ? '555-1234' : '123456789'}`}
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Flight Information */}
            <div className="border border-stone-200">
              <button
                onClick={() => setFlightOpen(!flightOpen)}
                className="w-full flex items-center justify-between p-4 bg-white hover:bg-stone-50"
              >
                <span className="text-sm font-montserrat tracking-wider uppercase font-bold">
                  FLIGHT INFORMATION
                </span>
                {flightOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>

              {flightOpen && (
                <div className="p-6 border-t border-stone-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Arrival Details */}
                    <div>
                      <h3 className="text-[10px] font-montserrat tracking-widest uppercase text-stone-400 mb-4">
                        FLIGHT ARRIVAL DETAILS
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">
                            FLIGHT NUMBER
                          </label>
                          <input
                            type="text"
                            value={formData.arrivalFlightNumber}
                            onChange={(e) => setFormData({ ...formData, arrivalFlightNumber: e.target.value })}
                            className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">
                              DATE
                            </label>
                            <input
                              type="date"
                              value={formData.arrivalDate}
                              onChange={(e) => setFormData({ ...formData, arrivalDate: e.target.value })}
                              className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">
                              TIME
                            </label>
                            <select
                              value={formData.arrivalTime}
                              onChange={(e) => setFormData({ ...formData, arrivalTime: e.target.value })}
                              className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900"
                            >
                              <option value="">CHOOSE</option>
                              <option value="00:00">00:00</option>
                              <option value="01:00">01:00</option>
                              <option value="02:00">02:00</option>
                              <option value="03:00">03:00</option>
                              <option value="04:00">04:00</option>
                              <option value="05:00">05:00</option>
                              <option value="06:00">06:00</option>
                              <option value="07:00">07:00</option>
                              <option value="08:00">08:00</option>
                              <option value="09:00">09:00</option>
                              <option value="10:00">10:00</option>
                              <option value="11:00">11:00</option>
                              <option value="12:00">12:00</option>
                              <option value="13:00">13:00</option>
                              <option value="14:00">14:00</option>
                              <option value="15:00">15:00</option>
                              <option value="16:00">16:00</option>
                              <option value="17:00">17:00</option>
                              <option value="18:00">18:00</option>
                              <option value="19:00">19:00</option>
                              <option value="20:00">20:00</option>
                              <option value="21:00">21:00</option>
                              <option value="22:00">22:00</option>
                              <option value="23:00">23:00</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Departure Details */}
                    <div>
                      <h3 className="text-[10px] font-montserrat tracking-widest uppercase text-stone-400 mb-4">
                        FLIGHT DEPARTURE DETAILS
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">
                            FLIGHT NUMBER
                          </label>
                          <input
                            type="text"
                            value={formData.departureFlightNumber}
                            onChange={(e) => setFormData({ ...formData, departureFlightNumber: e.target.value })}
                            className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">
                              DATE
                            </label>
                            <input
                              type="date"
                              value={formData.departureDate}
                              onChange={(e) => setFormData({ ...formData, departureDate: e.target.value })}
                              className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">
                              TIME
                            </label>
                            <select
                              value={formData.departureTime}
                              onChange={(e) => setFormData({ ...formData, departureTime: e.target.value })}
                              className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900"
                            >
                              <option value="">CHOOSE</option>
                              <option value="00:00">00:00</option>
                              <option value="01:00">01:00</option>
                              <option value="02:00">02:00</option>
                              <option value="03:00">03:00</option>
                              <option value="04:00">04:00</option>
                              <option value="05:00">05:00</option>
                              <option value="06:00">06:00</option>
                              <option value="07:00">07:00</option>
                              <option value="08:00">08:00</option>
                              <option value="09:00">09:00</option>
                              <option value="10:00">10:00</option>
                              <option value="11:00">11:00</option>
                              <option value="12:00">12:00</option>
                              <option value="13:00">13:00</option>
                              <option value="14:00">14:00</option>
                              <option value="15:00">15:00</option>
                              <option value="16:00">16:00</option>
                              <option value="17:00">17:00</option>
                              <option value="18:00">18:00</option>
                              <option value="19:00">19:00</option>
                              <option value="20:00">20:00</option>
                              <option value="21:00">21:00</option>
                              <option value="22:00">22:00</option>
                              <option value="23:00">23:00</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Special Requests */}
            <div className="border border-stone-200">
              <button
                onClick={() => setSpecialRequestsOpen(!specialRequestsOpen)}
                className="w-full flex items-center justify-between p-4 bg-white hover:bg-stone-50"
              >
                <span className="text-sm font-montserrat tracking-wider uppercase font-bold">
                  SPECIAL REQUESTS
                </span>
                {specialRequestsOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>

              {specialRequestsOpen && (
                <div className="p-6 border-t border-stone-200">
                  <div>
                    <label className="block text-[10px] font-montserrat tracking-widest uppercase mb-2">
                      ADDITIONAL REQUESTS
                    </label>
                    <textarea
                      value={formData.specialRequests}
                      onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                      rows={5}
                      className="w-full border border-stone-300 px-4 py-3 text-sm font-montserrat focus:outline-none focus:border-stone-900 resize-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Newsletter Signup */}
            <div className="border border-stone-200 p-6">
              <h3 className="text-sm font-montserrat tracking-wider uppercase font-bold mb-4">
                SIGN UP TO OUR NEWSLETTER
              </h3>
              <p className="text-xs font-montserrat text-stone-600 mb-4">
                To receive the latest news, exclusive offers, and event invitations from MPHO EDITION and Kerzner International, please select yes below.
              </p>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.newsletter}
                  onChange={(e) => setFormData({ ...formData, newsletter: e.target.checked })}
                  className="mt-1"
                />
                <span className="text-xs font-montserrat">
                  Yes, sign me up{' '}
                  <a href="#" className="underline">View terms</a>
                </span>
              </label>
              <p className="text-xs font-montserrat text-stone-600 mt-4">
                By proceeding to payment, you are confirming you agree to the{' '}
                <a href="#" className="underline">Booking Terms & Conditions</a>,{' '}
                <a href="#" className="underline">Cancellation policy</a>,{' '}
                <a href="#" className="underline">Privacy Policy</a> and{' '}
                <a href="#" className="underline">Website Terms & Conditions</a>
              </p>
            </div>
          </div>

          {/* Right Column - Booking Summary & Rate Policies */}
          <div className="lg:col-span-1 space-y-6">
            {/* Booking Summary */}
            <div className="bg-stone-100 border border-stone-200">
              <div className="p-6">
                <h2 className="text-sm font-montserrat tracking-wider uppercase font-bold mb-6">
                  BOOKING SUMMARY
                </h2>

                <div className="space-y-4 text-sm font-montserrat">
                  <div className="flex justify-between">
                    <span className="text-stone-600 uppercase text-[10px] tracking-wider">DATE</span>
                    <span className="text-xs text-right">
                      {formatDate(checkIn || '')} — {formatDate(checkOut || '')}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-stone-600 uppercase text-[10px] tracking-wider">NUMBER OF NIGHTS</span>
                    <span className="text-xs">{numberOfNights}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-stone-600 uppercase text-[10px] tracking-wider">GUESTS</span>
                    <span className="text-xs">{adults} Adults</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-stone-600 uppercase text-[10px] tracking-wider">ROOMS</span>
                    <span className="text-xs text-right">1 × {roomName}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-stone-600 uppercase text-[10px] tracking-wider">PACKAGE</span>
                    <span className="text-xs">Best Available Rate</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-stone-600 uppercase text-[10px] tracking-wider">PACKAGE RATE</span>
                    <span className="text-xs">USD {parseFloat(packageRate || '0').toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>

                  <div className="border-t border-stone-300 pt-4 mt-4">
                    <div className="flex justify-between items-end">
                      <span className="text-stone-600 uppercase text-[10px] tracking-wider">TOTAL PRICE INCL. TAX</span>
                      <span className="text-xl font-bold">USD {parseFloat(totalPrice || '0').toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Rate Policies */}
            <div className="bg-white border border-stone-200 p-6">
              <h2 className="text-sm font-montserrat tracking-wider uppercase font-bold mb-4">
                RATE POLICIES
              </h2>

              <div className="space-y-4 text-xs font-montserrat text-stone-700">
                <div>
                  <span className="font-bold">Check-in:</span> 3pm
                </div>
                <div>
                  <span className="font-bold">Check-out:</span> 12pm
                </div>
                <div>
                  A 25% deposit is required at the time of booking. Remaining balance to be paid 60 days prior to arrival. Reservations made within 60 days of arrival require full payment within 24 hours and will incur a cancellation fee of 100% of the total booking.
                </div>
                <div>
                  Bookings cancelled 60 days or less prior to arrival, will incur a cancellation fee of 100% of total room charges.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Booking Summary (Mobile Sticky) */}
        <div className="fixed bottom-0 left-0 right-0 bg-stone-100 border-t border-stone-200 lg:hidden">
          <button
            onClick={() => setBookingSummaryOpen(!bookingSummaryOpen)}
            className="w-full flex items-center justify-between p-4"
          >
            <span className="text-sm font-montserrat tracking-wider uppercase font-bold">
              BOOKING SUMMARY
            </span>
            {bookingSummaryOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>

          {bookingSummaryOpen && (
            <div className="p-4 border-t border-stone-300">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-montserrat tracking-widest uppercase text-stone-600">
                  TOTAL PRICE INCL. TAX
                </span>
                <span className="text-xl font-montserrat font-bold">
                  USD {parseFloat(totalPrice || '0').toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          )}

          <div className="p-4 border-t border-stone-300">
            <button
              onClick={handleSubmit}
              className="w-full bg-black text-white py-4 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-colors"
            >
              CREDIT CARD DETAILS
            </button>
          </div>
        </div>

        {/* Desktop Continue Button */}
        <div className="hidden lg:block mt-8">
          <div className="max-w-3xl mx-auto">
            <button
              onClick={handleSubmit}
              className="w-full bg-black text-white py-4 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-800 transition-colors"
            >
              CREDIT CARD DETAILS
            </button>
          </div>
        </div>
        </div>
      </div>
    </>
  );
};

export default BookingDetailsPage;
