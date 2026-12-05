import {
  contactChannelList,
  showroomLocationList,
  contactFaqList,
  contactTopicList,
  type ContactChannel,
  type ShowroomLocation,
  type ContactFaqItem,
  type ContactTopicItem,
} from '@/mock/contactData';

const CONTACTS_API_URL = 'http://localhost:3001/contacts';
const LOCAL_CONTACTS_KEY = 'verde_contact_requests';

export interface ContactSubmissionRequest {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  companyName: string;
  topicId: string;
  topicLabel: string;
  estimatedQuantity: string;
  messageText: string;
}

export interface ContactSubmissionRecord extends ContactSubmissionRequest {
  id: string;
  ticketCode: string;
  status: 'received' | 'contacted';
  createdAt: string;
}

function readLocalContacts(): ContactSubmissionRecord[] {
  try {
    const rawData = window.localStorage.getItem(LOCAL_CONTACTS_KEY);
    if (!rawData) {
      return [];
    }
    const parsed = JSON.parse(rawData);
    if (Array.isArray(parsed)) {
      return parsed as ContactSubmissionRecord[];
    }
    return [];
  } catch {
    return [];
  }
}

function saveLocalContacts(list: ContactSubmissionRecord[]) {
  try {
    window.localStorage.setItem(LOCAL_CONTACTS_KEY, JSON.stringify(list));
  } catch {
    return;
  }
}

export function getContactChannels(): Promise<ContactChannel[]> {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(contactChannelList);
    }, 250);
  });
}

export function getShowroomLocations(): Promise<ShowroomLocation[]> {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(showroomLocationList);
    }, 250);
  });
}

export function getContactFaqs(): Promise<ContactFaqItem[]> {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(contactFaqList);
    }, 250);
  });
}

export function getContactTopics(): Promise<ContactTopicItem[]> {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(contactTopicList);
    }, 250);
  });
}

export function getSavedContactRequests(): ContactSubmissionRecord[] {
  return readLocalContacts();
}

export async function submitContactRequest(
  payload: ContactSubmissionRequest
): Promise<ContactSubmissionRecord> {
  const now = new Date();
  const randomDigits = String(Math.floor(1000 + Math.random() * 9000));
  const record: ContactSubmissionRecord = {
    ...payload,
    id: 'contact-' + Date.now(),
    ticketCode: 'LH-' + now.getFullYear() + '-' + randomDigits,
    status: 'received',
    createdAt: now.toISOString(),
  };

  try {
    const response = await fetch(CONTACTS_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(record),
    });

    if (response.ok) {
      const savedOnServer = (await response.json()) as ContactSubmissionRecord;
      const localList = readLocalContacts();
      saveLocalContacts([savedOnServer, ...localList]);
      return savedOnServer;
    }
  } catch {
    const localList = readLocalContacts();
    saveLocalContacts([record, ...localList]);
    return record;
  }

  const localList = readLocalContacts();
  saveLocalContacts([record, ...localList]);
  return record;
}

export async function deleteContactRequest(contactId: string): Promise<ContactSubmissionRecord[]> {
  try {
    await fetch(CONTACTS_API_URL + '/' + encodeURIComponent(contactId), {
      method: 'DELETE',
    });
  } catch {
    saveLocalContacts(readLocalContacts());
  }

  const remainingList = readLocalContacts().filter(function (item) {
    return item.id !== contactId;
  });
  saveLocalContacts(remainingList);
  return remainingList;
}
