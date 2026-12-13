import { authenticatedRequest, type AuthenticatedUser } from '@/lib/api';

export type GroupDebtPosition = {
  groupID: string;
  groupName: string;
  currency: string;
  netAmountMinor: number;
};

export async function getDebtPositions(
  user: AuthenticatedUser,
  signal?: AbortSignal,
): Promise<GroupDebtPosition[]> {
  const response = await authenticatedRequest(user, '/api/users/me/debts', { signal });

  if (response.status === 401) {
    throw new Error('Your session could not be verified. Sign out and sign in again.');
  }
  if (!response.ok) throw new Error('Could not load your debt summary.');

  const body: unknown = await response.json();
  if (!Array.isArray(body) || !body.every(isGroupDebtPosition)) {
    throw new Error('The backend returned an invalid debt summary.');
  }

  return body;
}

function isGroupDebtPosition(value: unknown): value is GroupDebtPosition {
  if (!value || typeof value !== 'object') return false;

  const position = value as Record<string, unknown>;
  return typeof position.groupID === 'string' && position.groupID.length > 0
    && typeof position.groupName === 'string' && position.groupName.length > 0
    && typeof position.currency === 'string' && position.currency.length > 0
    && typeof position.netAmountMinor === 'number'
    && Number.isSafeInteger(position.netAmountMinor)
    && position.netAmountMinor !== 0;
}
