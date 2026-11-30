import re, zlib

def extract_pdf_text(filepath):
    with open(filepath, 'rb') as f:
        content = f.read()
    
    results = []
    
    # Find compressed streams and decompress them
    stream_pattern = re.compile(b'stream\r?\n(.*?)\r?\nendstream', re.DOTALL)
    for match in stream_pattern.finditer(content):
        stream_data = match.group(1)
        try:
            decompressed = zlib.decompress(stream_data)
            text = decompressed.decode('utf-8', errors='ignore')
            # Extract text from PDF content streams
            tj_matches = re.findall(r'\(([^)]{2,})\)\s*[Tj]', text)
            for t in tj_matches:
                cleaned = t.strip()
                if cleaned and len(cleaned) > 1:
                    results.append(cleaned)
            
            # Also find TJ array text
            tj_arr = re.findall(r'\[([^\]]+)\]\s*TJ', text)
            for arr in tj_arr:
                parts = re.findall(r'\(([^)]+)\)', arr)
                line = ''.join(parts)
                if line.strip():
                    results.append(line.strip())
        except:
            # Try raw text extraction
            try:
                text = stream_data.decode('latin-1', errors='ignore')
                tj_matches = re.findall(r'\(([^)]{2,})\)\s*[Tj]', text)
                for t in tj_matches:
                    cleaned = t.strip()
                    if cleaned and len(cleaned) > 1:
                        results.append(cleaned)
            except:
                pass
    
    return results

# English resume
print("=== ENGLISH RESUME ===")
results = extract_pdf_text(r'd:\Projects\portfolio\Nitheesh Resume 22-4-26.pdf')
for r in results:
    print(r)

print("\n=== JAPANESE RESUME ===")
results2 = extract_pdf_text(r'd:\Projects\portfolio\Nitheesh Resume Japanese 2026 with photo final.pdf')
for r in results2:
    print(r)
