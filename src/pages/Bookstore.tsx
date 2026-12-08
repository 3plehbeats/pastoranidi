import { useEffect, useState } from "react";
import PublicLayout from "@/components/PublicLayout";
import PageHero from "@/components/PageHero";
import { supabase } from "@/integrations/supabase/client";
import { BookOpen, Download, ExternalLink, ShoppingBag } from "lucide-react";
import aboutBg from "@/assets/about-bg.jpg";
import taking2027Pdf from "@/assets/taking-2027-today.pdf.asset.json";
import { usePageContent } from "@/hooks/usePageContent";
import { useQuery } from "@tanstack/react-query";
import { BOOK_ASSET_ORIGIN, fetchPdf, savePdf } from "@/lib/pdfDownload";

interface Book {
  id: string;
  title: string;
  author: string;
  description: string | null;
  price: number | null;
  image_url: string | null;
  purchase_link: string | null;
}

const Bookstore = () => {
  const { get } = usePageContent("bookstore");
  const [books, setBooks] = useState<Book[]>([]);
  const pdfUrl = new URL(taking2027Pdf.url, BOOK_ASSET_ORIGIN).href;
  const pdf = useQuery({
    queryKey: ["book-pdf", pdfUrl],
    queryFn: () => fetchPdf(pdfUrl),
    staleTime: Infinity,
    retry: 1,
  });

  useEffect(() => {
    supabase
      .from("books")
      .select("*")
      .eq("is_active", true)
      .then(({ data }) => {
        if (data) setBooks(data);
      });
  }, []);

  return (
    <PublicLayout>
      <PageHero title="Books & Resources" subtitle="Materials to deepen your faith and empower your life" backgroundImage={aboutBg} />

      {/* Quote Banner */}
      <section className="bg-primary py-8">
        <div className="container mx-auto px-4 text-center max-w-3xl space-y-4">
          <blockquote className="font-serif text-lg md:text-xl italic text-primary-foreground/90 whitespace-pre-line">
            {get("quote_text", '"Reading is to the mind what exercise is to the body."')}
          </blockquote>
          <p className="text-secondary font-semibold mt-2">— {get("quote_author", "Richard Steele")}</p>
        </div>
      </section>

      {/* Store Links */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-3">
            {get("intro_heading", "Shop Dr. Patrick Anidi's Books")}
          </h2>
          <p className="text-muted-foreground mb-10 max-w-xl mx-auto whitespace-pre-line">
            {get("intro_text", "Explore inspiring titles by Dr. Patrick Anidi. Available on Amazon and Selar.")}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <a
              href={get("amazon_link", "https://www.amazon.com/stores/Patrick-Anidi/author/B086WQX7LR")}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-4 p-8 rounded-2xl bg-card border border-border hover:border-secondary hover:shadow-xl transition-all duration-300"
            >
              <div className="h-16 w-16 rounded-full bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                <ShoppingBag className="h-8 w-8 text-secondary" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-1">Amazon Store</h3>
                <p className="text-muted-foreground text-sm">Browse & purchase on Amazon</p>
              </div>
              <span className="inline-flex items-center gap-1 text-secondary font-medium text-sm group-hover:underline">
                Visit Store <ExternalLink className="h-4 w-4" />
              </span>
            </a>
            <a
              href={get("selar_link", "https://selar.com/m/patrick-anidi1")}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-4 p-8 rounded-2xl bg-card border border-border hover:border-secondary hover:shadow-xl transition-all duration-300"
            >
              <div className="h-16 w-16 rounded-full bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                <BookOpen className="h-8 w-8 text-secondary" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-1">Selar Store</h3>
                <p className="text-muted-foreground text-sm">Browse & purchase on Selar</p>
              </div>
              <span className="inline-flex items-center gap-1 text-secondary font-medium text-sm group-hover:underline">
                Visit Store <ExternalLink className="h-4 w-4" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Database Books */}
      <section className="section-padding bg-muted/50">
        <div className="container mx-auto max-w-5xl">
          <h2 className="font-serif text-2xl font-bold text-foreground text-center mb-10">Featured Books</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {books.map((book) => (
              <div key={book.id} className="rounded-lg overflow-hidden bg-card border border-border hover:shadow-lg transition-shadow">
                {book.image_url ? (
                  <img src={book.image_url} alt={book.title} className="w-full h-64 object-cover" />
                ) : (
                  <div className="w-full h-64 bg-muted flex items-center justify-center">
                    <BookOpen className="h-16 w-16 text-muted-foreground/30" />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="font-serif text-lg font-semibold text-foreground">{book.title}</h3>
                  <p className="text-secondary text-sm mb-2">by {book.author}</p>
                  {book.description && <p className="text-muted-foreground text-sm mb-3 line-clamp-3">{book.description}</p>}
                  <div className="flex items-center justify-between">
                    {book.price && <span className="font-semibold text-foreground">₦{book.price.toLocaleString()}</span>}
                    {book.purchase_link && (
                      <a href={book.purchase_link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-secondary text-sm hover:underline">
                        Purchase <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
            <div className="rounded-lg overflow-hidden bg-card border border-border hover:shadow-lg transition-shadow">
              <div className="w-full h-64 bg-primary/5 flex items-center justify-center">
                <BookOpen className="h-16 w-16 text-secondary" />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-lg font-semibold text-foreground">Taking 2027 Today</h3>
                <p className="text-muted-foreground text-sm mt-2">Read or save the complete book as a PDF.</p>
                <button
                  type="button"
                  disabled={pdf.isPending}
                  onClick={() => {
                    if (pdf.data) void savePdf(pdf.data, "taking-2027-today.pdf");
                    else void pdf.refetch();
                  }}
                  className="mt-5 inline-flex items-center gap-2 rounded-md bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground hover:bg-secondary/90 transition-colors disabled:opacity-60"
                >
                  <Download className="h-4 w-4" />
                  {pdf.isPending ? "Preparing PDF…" : pdf.isError ? "Retry PDF" : "Download PDF"}
                </button>
                {pdf.isError && <p role="alert" className="mt-2 text-sm text-destructive">Unable to load the PDF. Please try again.</p>}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default Bookstore;
