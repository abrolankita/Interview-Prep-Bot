/**
 * parser.js
 * Handles reading .txt and .pdf files uploaded by the user.
 * Extracts plain text from resume and job description documents.
 */

const Parser = (() => {

  // Configure PDF.js worker
  if (typeof pdfjsLib !== 'undefined') {
    pdfjsLib.GlobalWorkerOptions.workerSrc =
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }

  /**
   * Read a File object and return its plain text content.
   * Supports .txt and .pdf files.
   */
  async function readFile(file) {
    if (!file) throw new Error('No file provided');
    const ext = file.name.split('.').pop().toLowerCase();
    if (ext === 'txt') return readTxt(file);
    if (ext === 'pdf') return readPdf(file);
    throw new Error(`Unsupported file type: .${ext}. Please use .txt or .pdf`);
  }

  /** Read plain text file */
  function readTxt(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = e => resolve(e.target.result.trim());
      reader.onerror = () => reject(new Error('Failed to read text file'));
      reader.readAsText(file);
    });
  }

  /** Read PDF file using PDF.js and extract all text */
  async function readPdf(file) {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const pages = [];
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const pageText = content.items.map(item => item.str).join(' ');
      pages.push(pageText);
    }
    return pages.join('\n').trim();
  }

  /**
   * Extract structured keywords from resume text.
   * Returns an object with skills, experience snippets, education, and raw text.
   */
  function parseResume(text) {
    if (!text || text.length < 20) return null;

    const lower = text.toLowerCase();

    // Extract skills — look for common tech keywords
    const skillKeywords = [
      'javascript','typescript','python','java','c++','c#','go','rust','swift','kotlin',
      'react','angular','vue','node','express','django','flask','spring','rails',
      'sql','mysql','postgresql','mongodb','redis','elasticsearch','dynamodb',
      'aws','azure','gcp','docker','kubernetes','terraform','jenkins','ci/cd',
      'machine learning','deep learning','nlp','tensorflow','pytorch','scikit',
      'html','css','sass','rest','graphql','grpc','microservices','serverless',
      'agile','scrum','git','linux','bash','data science','analytics','tableau',
      'product management','roadmap','stakeholder','kpi','okr','a/b testing',
      'leadership','mentoring','cross-functional','strategy','vision','execution'
    ];
    const skills = skillKeywords.filter(k => lower.includes(k));

    // Extract years of experience (rough heuristic)
    const expMatch = text.match(/(\d+)\+?\s*years?\s*(of\s*)?(experience|exp)/i);
    const yearsExp = expMatch ? parseInt(expMatch[1]) : null;

    // Extract education level
    const education = [];
    if (lower.includes('phd') || lower.includes('doctorate')) education.push('PhD');
    if (lower.includes('master') || lower.includes(' ms ') || lower.includes('m.s.')) education.push('Masters');
    if (lower.includes('bachelor') || lower.includes(' bs ') || lower.includes('b.s.') || lower.includes('b.tech')) education.push('Bachelors');

    // Extract job titles from common patterns
    const titlePatterns = [
      'software engineer','senior engineer','staff engineer','principal engineer',
      'engineering manager','vp of engineering','cto','ceo','coo','cfo',
      'product manager','product owner','product lead','head of product',
      'data scientist','data engineer','ml engineer','ai engineer',
      'devops engineer','site reliability','platform engineer',
      'frontend developer','backend developer','full stack','fullstack',
      'tech lead','team lead','scrum master','architect'
    ];
    const titles = titlePatterns.filter(t => lower.includes(t));

    // Extract company names heuristic (lines with "at", "inc", "corp", "ltd")
    const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
    const companyLines = lines.filter(l =>
      /(inc\.|corp\.|ltd\.|llc|company|co\.|technologies|solutions|systems)/i.test(l) &&
      l.length < 80
    );

    return {
      raw: text,
      skills,
      yearsExp,
      education,
      titles,
      companyLines: companyLines.slice(0, 5),
      wordCount: text.split(/\s+/).length
    };
  }

  /**
   * Extract structured info from job description text.
   */
  function parseJD(text) {
    if (!text || text.length < 20) return null;

    const lower = text.toLowerCase();

    // Extract required skills
    const skillKeywords = [
      'javascript','typescript','python','java','c++','c#','go','rust','swift','kotlin',
      'react','angular','vue','node','express','django','flask','spring','rails',
      'sql','mysql','postgresql','mongodb','redis','elasticsearch','dynamodb',
      'aws','azure','gcp','docker','kubernetes','terraform','jenkins','ci/cd',
      'machine learning','deep learning','nlp','tensorflow','pytorch',
      'html','css','rest','graphql','microservices','serverless',
      'agile','scrum','git','linux','bash','data science','analytics',
      'product management','roadmap','stakeholder','kpi','okr',
      'leadership','strategy','vision','communication'
    ];
    const requiredSkills = skillKeywords.filter(k => lower.includes(k));

    // Extract seniority level
    let seniority = 'mid';
    if (lower.includes('senior') || lower.includes('sr.') || lower.includes('lead') || lower.includes('principal')) seniority = 'senior';
    else if (lower.includes('junior') || lower.includes('jr.') || lower.includes('entry') || lower.includes('associate')) seniority = 'junior';
    else if (lower.includes('staff') || lower.includes('director') || lower.includes('vp ') || lower.includes('head of')) seniority = 'executive';

    // Extract role type
    let roleType = 'engineering';
    if (lower.includes('product manager') || lower.includes('product owner')) roleType = 'product';
    else if (lower.includes('data scientist') || lower.includes('machine learning') || lower.includes('ml engineer')) roleType = 'data';
    else if (lower.includes('devops') || lower.includes('sre') || lower.includes('infrastructure')) roleType = 'devops';
    else if (lower.includes('frontend') || lower.includes('front-end') || lower.includes('ui engineer')) roleType = 'frontend';
    else if (lower.includes('backend') || lower.includes('back-end') || lower.includes('server-side')) roleType = 'backend';
    else if (lower.includes('full stack') || lower.includes('fullstack')) roleType = 'fullstack';
    else if (lower.includes('mobile') || lower.includes('android') || lower.includes('ios')) roleType = 'mobile';
    else if (lower.includes('manager') || lower.includes('director') || lower.includes('vp ')) roleType = 'management';

    // Extract responsibilities section
    const responsibilitiesMatch = text.match(/responsibilit(?:y|ies)[:\n]([\s\S]{0,600}?)(?:\n\n|\nRequirement|\nQualification|$)/i);
    const responsibilities = responsibilitiesMatch ? responsibilitiesMatch[1].trim() : '';

    // Extract requirements section
    const requirementsMatch = text.match(/(?:requirement|qualification)s?[:\n]([\s\S]{0,600}?)(?:\n\n|$)/i);
    const requirements = requirementsMatch ? requirementsMatch[1].trim() : '';

    // Extract company name (usually first non-empty line or line with "About")
    const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
    const companyLine = lines.find(l => l.length < 60 && l.length > 3) || '';

    return {
      raw: text,
      requiredSkills,
      seniority,
      roleType,
      responsibilities,
      requirements,
      companyLine,
      wordCount: text.split(/\s+/).length
    };
  }

  /**
   * Find the overlap between resume skills and JD skills.
   * Used to generate targeted questions.
   */
  function getSkillOverlap(resumeData, jdData) {
    if (!resumeData || !jdData) return [];
    return resumeData.skills.filter(s => jdData.requiredSkills.includes(s));
  }

  return { readFile, parseResume, parseJD, getSkillOverlap };
})();
