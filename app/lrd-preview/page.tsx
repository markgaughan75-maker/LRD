import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Building2,
  MapPin,
  FileText,
  Phone,
  Mail,
  Download,
  Calendar,
  Users,
  Car,
  TreePine,
  Zap,
  Shield,
} from "lucide-react"

export default function LRDPreviewPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gray-800 text-white py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Building2 className="w-8 h-8" />
              <div>
                <h1 className="text-2xl font-bold">Clongriffin Phase 2 LRD</h1>
                <p className="text-gray-200">Large Residential Development</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-200">Planning Reference</p>
              <p className="font-semibold">F23A/0456</p>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex space-x-8 py-4">
            <a href="#home" className="text-gray-800 font-medium border-b-2 border-gray-800 pb-2">
              Home
            </a>
            <a href="#documents" className="text-gray-600 hover:text-gray-800 pb-2">
              Planning Documents
            </a>
            <a href="#drawings" className="text-gray-600 hover:text-gray-800 pb-2">
              Drawings
            </a>
            <a href="#community" className="text-gray-600 hover:text-gray-800 pb-2">
              Community Benefits
            </a>
            <a href="#contact" className="text-gray-600 hover:text-gray-800 pb-2">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <Badge className="mb-4 bg-green-100 text-green-800">Planning Application Submitted</Badge>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Modern Residential Development in Clongriffin</h2>
              <p className="text-gray-600 mb-6">
                A large-scale residential development comprising 245 residential units including apartments, duplexes,
                and houses with associated amenities and infrastructure in Dublin 13. This development prioritizes
                sustainable living with energy-efficient homes, extensive green spaces, and community facilities.
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  Clongriffin, Dublin 13
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Application: Aug 2023
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span>A3 BER Rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <TreePine className="w-4 h-4 text-green-600" />
                  <span>30% Green Space</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-green-600" />
                  <span>Solar Ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-green-600" />
                  <span>Community Hub</span>
                </div>
              </div>
            </div>
            <div>
              <img
                src="/modern-residential-development-aerial-view-with-gr.jpg"
                alt="Development visualization"
                className="w-full h-64 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Information */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Development Overview</h3>
          <div className="grid md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="text-center">
                <Users className="w-8 h-8 text-gray-700 mx-auto mb-2" />
                <CardTitle className="text-2xl">245</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">Total Residential Units</p>
                <p className="text-xs text-gray-500 mt-1">Mixed housing types</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <Building2 className="w-8 h-8 text-gray-700 mx-auto mb-2" />
                <CardTitle className="text-2xl">12.4</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">Hectares Site Area</p>
                <p className="text-xs text-gray-500 mt-1">Prime location</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <Car className="w-8 h-8 text-gray-700 mx-auto mb-2" />
                <CardTitle className="text-2xl">335</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">Total Parking Spaces</p>
                <p className="text-xs text-gray-500 mt-1">Including EV charging</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <Shield className="w-8 h-8 text-gray-700 mx-auto mb-2" />
                <CardTitle className="text-2xl">A3</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">Minimum BER Rating</p>
                <p className="text-xs text-gray-500 mt-1">Energy efficient</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Community Benefits */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Community Benefits</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <TreePine className="w-8 h-8 text-green-600 mb-2" />
                <CardTitle>Green Spaces</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Over 30% of the site dedicated to parks, playgrounds, and landscaped areas for community enjoyment.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="w-8 h-8 text-green-600 mb-2" />
                <CardTitle>Community Hub</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Dedicated community center with meeting rooms, fitness facilities, and social spaces for residents.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Zap className="w-8 h-8 text-green-600 mb-2" />
                <CardTitle>Sustainable Living</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Solar-ready homes, EV charging points, and sustainable drainage systems throughout the development.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Planning Documents */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Planning Application Documents</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { name: "Planning Application Form", size: "2.4 MB", type: "PDF", category: "Application" },
              { name: "Architectural Drawings", size: "15.2 MB", type: "PDF", category: "Drawings" },
              { name: "Planning Statement", size: "1.8 MB", type: "PDF", category: "Planning" },
              { name: "Environmental Impact Assessment", size: "8.7 MB", type: "PDF", category: "Environment" },
              { name: "Traffic Impact Assessment", size: "3.2 MB", type: "PDF", category: "Engineering" },
              { name: "Site Location Map", size: "0.9 MB", type: "PDF", category: "Drawings" },
              { name: "Landscape Plans", size: "4.1 MB", type: "PDF", category: "Landscape" },
              { name: "Engineering Reports", size: "6.3 MB", type: "PDF", category: "Engineering" },
            ].map((doc, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="font-medium text-gray-900">{doc.name}</p>
                        <p className="text-sm text-gray-600">
                          {doc.category} • {doc.type} • {doc.size}
                        </p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-12 bg-gray-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Contact Information</h3>
              <p className="text-gray-200 mb-6">
                For inquiries about this development or to request additional information, please contact:
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Building2 className="w-5 h-5" />
                  <span>Cairn Homes Properties Ltd</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5" />
                  <span>info@cairnhomes.ie</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5" />
                  <span>+353 1 234 5678</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">Planning Authority</h3>
              <p className="text-gray-200 mb-4">
                This application has been submitted to Dublin City Council. For official planning information:
              </p>
              <Button
                variant="outline"
                className="bg-transparent border-white text-white hover:bg-white hover:text-gray-800"
              >
                View on Planning Portal
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <Building2 className="w-6 h-6" />
              <span className="font-semibold">Clongriffin Phase 2 LRD</span>
            </div>
            <div className="text-sm text-gray-400">
              © 2024 Cairn Homes Properties Ltd. All rights reserved. | Planning Ref: F23A/0456
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
