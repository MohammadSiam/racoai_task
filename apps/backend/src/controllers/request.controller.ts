import { Request, Response } from "express";
import * as requestService from "../services/request.service";
import { sendSuccess } from "../utils/api-response";
import { RequestStatus } from "@repo/shared";
import { param } from "../utils/params";

export async function getRequests(req: Request, res: Response) {
  const requests = await requestService.getRequestsByProject(param(req.params.id));
  sendSuccess(res, requests);
}

export async function createRequest(req: Request, res: Response) {
  const request = await requestService.createRequest(
    param(req.params.id),
    req.user!.id,
    req.body.message,
  );
  sendSuccess(res, request, "Request submitted", 201);
}

export async function acceptRequest(req: Request, res: Response) {
  const request = await requestService.updateRequestStatus(
    param(req.params.requestId),
    req.user!.id,
    RequestStatus.ACCEPTED,
  );
  sendSuccess(res, request, "Request accepted");
}

export async function rejectRequest(req: Request, res: Response) {
  const request = await requestService.updateRequestStatus(
    param(req.params.requestId),
    req.user!.id,
    RequestStatus.REJECTED,
  );
  sendSuccess(res, request, "Request rejected");
}

export async function withdrawRequest(req: Request, res: Response) {
  await requestService.withdrawRequest(param(req.params.requestId), req.user!.id);
  sendSuccess(res, null, "Request withdrawn");
}
